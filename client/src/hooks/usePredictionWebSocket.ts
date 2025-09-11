import { useEffect, useRef, useState, useCallback } from 'react';

interface MarketUpdate {
  predictions: any[];
  timestamp: string;
}

interface WebSocketMessage {
  type: string;
  data: any;
}

export function usePredictionWebSocket() {
  const ws = useRef<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<MarketUpdate | null>(null);
  const reconnectTimeout = useRef<NodeJS.Timeout>();
  const pingInterval = useRef<NodeJS.Timeout>();

  const connect = useCallback(() => {
    try {
      // Connect to WebSocket server with better URL handling
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const host = window.location.hostname;
      const port = window.location.port || (protocol === 'wss:' ? '443' : '5000');
      const wsUrl = port === '443' || port === '80' 
        ? `${protocol}//${host}/ws/prediction-market`
        : `${protocol}//${host}:${port}/ws/prediction-market`;
      
      console.log('Connecting to WebSocket:', wsUrl);
      ws.current = new WebSocket(wsUrl);

      ws.current.onopen = () => {
        console.log('WebSocket connected to prediction market');
        setIsConnected(true);
        
        // Start ping interval to keep connection alive
        pingInterval.current = setInterval(() => {
          if (ws.current?.readyState === WebSocket.OPEN) {
            ws.current.send(JSON.stringify({ type: 'ping' }));
          }
        }, 30000); // Ping every 30 seconds
      };

      ws.current.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data);
          
          switch (message.type) {
            case 'initial':
            case 'market_update':
              setLastUpdate({
                predictions: message.data.predictions,
                timestamp: message.data.timestamp
              });
              break;
              
            case 'bet_placed':
              // Handle bet updates
              console.log('Bet placed:', message.data);
              break;
              
            case 'prediction_update':
              // Handle prediction updates
              console.log('Prediction updated:', message.data);
              break;
              
            case 'pong':
              // Server acknowledged ping
              break;
              
            default:
              console.log('Unknown message type:', message.type);
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      ws.current.onerror = (error) => {
        console.error('WebSocket error:', error);
        setIsConnected(false);
        
        // Clear intervals on error
        if (pingInterval.current) {
          clearInterval(pingInterval.current);
        }
      };

      ws.current.onclose = () => {
        console.log('WebSocket disconnected');
        setIsConnected(false);
        
        // Clear ping interval
        if (pingInterval.current) {
          clearInterval(pingInterval.current);
        }
        
        // Attempt to reconnect after 5 seconds (only if not manually disconnected)
        if (!ws.current || ws.current.readyState !== WebSocket.CLOSING) {
          reconnectTimeout.current = setTimeout(() => {
            console.log('Attempting to reconnect...');
            connect();
          }, 5000);
        }
      };
    } catch (error) {
      console.error('Failed to connect to WebSocket:', error);
      setIsConnected(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    if (reconnectTimeout.current) {
      clearTimeout(reconnectTimeout.current);
    }
    
    if (pingInterval.current) {
      clearInterval(pingInterval.current);
    }
    
    if (ws.current) {
      ws.current.close();
      ws.current = null;
    }
    
    setIsConnected(false);
  }, []);

  const subscribeToPrediction = useCallback((predictionId: string) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({
        type: 'subscribe',
        data: { predictionId }
      }));
    }
  }, []);

  useEffect(() => {
    connect();
    
    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  return {
    isConnected,
    lastUpdate,
    subscribeToPrediction
  };
}