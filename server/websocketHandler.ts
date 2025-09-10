import { WebSocketServer, WebSocket } from 'ws';
import { Server } from 'http';
import { predictionMarketService } from './predictionMarketService';

interface WSMessage {
  type: string;
  data: any;
}

class WebSocketHandler {
  private wss: WebSocketServer | null = null;
  private clients: Set<WebSocket> = new Set();
  private marketUpdateInterval: NodeJS.Timeout | null = null;

  initialize(server: Server) {
    this.wss = new WebSocketServer({ 
      server,
      path: '/ws/prediction-market'
    });

    this.wss.on('connection', (ws: WebSocket) => {
      console.log('New WebSocket connection for prediction market');
      this.clients.add(ws);

      // Send initial data
      this.sendInitialData(ws);

      ws.on('message', async (message: string) => {
        try {
          const msg: WSMessage = JSON.parse(message);
          await this.handleMessage(ws, msg);
        } catch (error) {
          console.error('WebSocket message error:', error);
        }
      });

      ws.on('close', () => {
        console.log('WebSocket connection closed');
        this.clients.delete(ws);
      });

      ws.on('error', (error) => {
        console.error('WebSocket error:', error);
        this.clients.delete(ws);
      });
    });

    // Start market updates
    this.startMarketUpdates();
  }

  private async sendInitialData(ws: WebSocket) {
    try {
      const predictions = await predictionMarketService.getActivePredictions();
      const leaderboard = await predictionMarketService.getLeaderboard();
      
      ws.send(JSON.stringify({
        type: 'initial',
        data: {
          predictions,
          leaderboard,
          timestamp: new Date().toISOString()
        }
      }));
    } catch (error) {
      console.error('Error sending initial data:', error);
    }
  }

  private async handleMessage(ws: WebSocket, msg: WSMessage) {
    switch (msg.type) {
      case 'subscribe':
        // Subscribe to specific prediction updates
        ws.send(JSON.stringify({
          type: 'subscribed',
          data: { predictionId: msg.data.predictionId }
        }));
        break;
        
      case 'ping':
        ws.send(JSON.stringify({ type: 'pong' }));
        break;
        
      default:
        console.log('Unknown message type:', msg.type);
    }
  }

  private startMarketUpdates() {
    // Send market updates every 10 seconds
    this.marketUpdateInterval = setInterval(async () => {
      if (this.clients.size === 0) return;

      try {
        // Get updated data (predictions are automatically updated with real-time data)
        const predictions = await predictionMarketService.getActivePredictions();
        
        // Simulate some market activity
        const marketUpdate = {
          type: 'market_update',
          data: {
            predictions: predictions.map((p: any) => ({
              ...p,
              // Add random volume changes to simulate activity
              volume24h: p.volume24h + Math.floor(Math.random() * 1000 - 500),
              // Update odds with small variations
              currentOdds: {
                yes: Math.max(1.01, Math.min(9.99, p.currentOdds.yes + (Math.random() - 0.5) * 0.1)),
                no: Math.max(1.01, Math.min(9.99, p.currentOdds.no + (Math.random() - 0.5) * 0.1))
              }
            })),
            timestamp: new Date().toISOString()
          }
        };

        this.broadcast(marketUpdate);
      } catch (error) {
        console.error('Error sending market updates:', error);
      }
    }, 10000); // Every 10 seconds
  }

  private broadcast(message: any) {
    const data = JSON.stringify(message);
    this.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    });
  }

  public broadcastBetUpdate(betData: any) {
    this.broadcast({
      type: 'bet_placed',
      data: betData
    });
  }

  public broadcastPredictionUpdate(predictionData: any) {
    this.broadcast({
      type: 'prediction_update',
      data: predictionData
    });
  }

  shutdown() {
    if (this.marketUpdateInterval) {
      clearInterval(this.marketUpdateInterval);
    }
    
    this.clients.forEach(client => client.close());
    this.clients.clear();
    
    if (this.wss) {
      this.wss.close();
    }
  }
}

export const websocketHandler = new WebSocketHandler();