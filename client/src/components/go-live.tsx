import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { 
  Video, VideoOff, Mic, MicOff, Camera, CameraOff, Monitor, Smartphone,
  Settings, Users, Share2, Wifi, WifiOff, Eye, EyeOff, Maximize,
  RotateCw, Zap, Signal, Activity, AlertCircle, CheckCircle, X,
  Play, Pause, Square, Circle, Radio, Layers, Sparkles, Shield
} from "lucide-react";
import { useWebSocket, ConnectionState } from "@/lib/websocket-service";

interface StreamConfig {
  title: string;
  description: string;
  category: string;
  privacy: 'public' | 'private' | 'followers';
  quality: 'auto' | '360p' | '720p' | '1080p' | '4K';
  lowLatency: boolean;
  recordStream: boolean;
  chatEnabled: boolean;
  donationsEnabled: boolean;
}

interface StreamStats {
  bitrate: number;
  fps: number;
  resolution: string;
  viewers: number;
  duration: number;
  networkQuality: 'excellent' | 'good' | 'fair' | 'poor';
  cpuUsage: number;
  droppedFrames: number;
}

export function GoLive() {
  const { toast } = useToast();
  const { connectionState, isConnected, startStream, endStream, sendStreamStats } = useWebSocket();
  
  // Media refs
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const screenWakeLockRef = useRef<WakeLockSentinel | null>(null);
  
  // State
  const [isStreaming, setIsStreaming] = useState(false);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [streamId, setStreamId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [screenShareEnabled, setScreenShareEnabled] = useState(false);
  const [permissionError, setPermissionError] = useState<string | null>(null);
  
  // Stream config
  const [streamConfig, setStreamConfig] = useState<StreamConfig>({
    title: '',
    description: '',
    category: 'fashion',
    privacy: 'public',
    quality: 'auto',
    lowLatency: true,
    recordStream: false,
    chatEnabled: true,
    donationsEnabled: false
  });
  
  // Stream stats
  const [streamStats, setStreamStats] = useState<StreamStats>({
    bitrate: 0,
    fps: 0,
    resolution: '0x0',
    viewers: 0,
    duration: 0,
    networkQuality: 'excellent',
    cpuUsage: 0,
    droppedFrames: 0
  });
  
  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/iPhone|iPad|iPod|Android/i.test(navigator.userAgent));
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  // Get video constraints based on quality and device
  const getVideoConstraints = useCallback(() => {
    const qualityMap = {
      '360p': { width: 640, height: 360 },
      '720p': { width: 1280, height: 720 },
      '1080p': { width: 1920, height: 1080 },
      '4K': { width: 3840, height: 2160 },
      'auto': { width: { ideal: isMobile ? 720 : 1920 }, height: { ideal: isMobile ? 1280 : 1080 } }
    };
    
    const quality = qualityMap[streamConfig.quality];
    
    return {
      video: videoEnabled ? {
        ...quality,
        facingMode: isMobile ? facingMode : undefined,
        frameRate: { ideal: 30, max: 60 }
      } : false,
      audio: audioEnabled ? {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
        sampleRate: 48000
      } : false
    };
  }, [streamConfig.quality, isMobile, facingMode, videoEnabled, audioEnabled]);
  
  // Request screen wake lock for mobile
  const requestWakeLock = async () => {
    if ('wakeLock' in navigator && isMobile) {
      try {
        screenWakeLockRef.current = await navigator.wakeLock.request('screen');
        console.log('Screen wake lock acquired');
      } catch (error) {
        console.error('Failed to acquire wake lock:', error);
      }
    }
  };
  
  // Release wake lock
  const releaseWakeLock = () => {
    if (screenWakeLockRef.current) {
      screenWakeLockRef.current.release();
      screenWakeLockRef.current = null;
      console.log('Screen wake lock released');
    }
  };
  
  // Handle visibility change (mobile app backgrounding)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && isStreaming) {
        toast({
          title: "Stream Paused",
          description: "Your stream is paused while the app is in the background",
          variant: "default"
        });
      } else if (!document.hidden && isStreaming) {
        requestWakeLock();
        toast({
          title: "Stream Resumed",
          description: "Your stream has been resumed",
          variant: "default"
        });
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [isStreaming, toast]);
  
  // Start preview
  const startPreview = async () => {
    try {
      setPermissionError(null);
      const constraints = getVideoConstraints();
      
      // Request permissions
      streamRef.current = await navigator.mediaDevices.getUserMedia(constraints);
      
      if (videoRef.current) {
        videoRef.current.srcObject = streamRef.current;
        await videoRef.current.play();
      }
      
      setIsPreviewing(true);
      
      toast({
        title: "Preview Started",
        description: "Check your video and audio before going live",
        variant: "default"
      });
    } catch (error: any) {
      console.error('Error accessing media devices:', error);
      
      let errorMessage = 'Failed to access camera/microphone';
      if (error.name === 'NotAllowedError') {
        errorMessage = 'Camera/microphone permission denied. Please allow access in your browser settings.';
      } else if (error.name === 'NotFoundError') {
        errorMessage = 'No camera or microphone found. Please connect a device.';
      } else if (error.name === 'NotReadableError') {
        errorMessage = 'Camera/microphone is already in use by another application.';
      }
      
      setPermissionError(errorMessage);
      toast({
        title: "Media Error",
        description: errorMessage,
        variant: "destructive"
      });
    }
  };
  
  // Stop preview
  const stopPreview = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    setIsPreviewing(false);
  };
  
  // Switch camera (mobile)
  const switchCamera = async () => {
    if (!isMobile || !streamRef.current) return;
    
    const newFacingMode = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(newFacingMode);
    
    // Stop current video track
    const videoTrack = streamRef.current.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.stop();
    }
    
    try {
      // Get new video track with switched camera
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: newFacingMode,
          width: { ideal: 720 },
          height: { ideal: 1280 }
        }
      });
      
      const newVideoTrack = newStream.getVideoTracks()[0];
      
      // Replace video track in stream
      streamRef.current.removeTrack(videoTrack);
      streamRef.current.addTrack(newVideoTrack);
      
      // Update video element
      if (videoRef.current) {
        videoRef.current.srcObject = streamRef.current;
      }
      
      // Update peer connection if streaming
      if (peerConnectionRef.current && isStreaming) {
        const sender = peerConnectionRef.current.getSenders().find(
          s => s.track?.kind === 'video'
        );
        if (sender) {
          sender.replaceTrack(newVideoTrack);
        }
      }
      
      toast({
        title: "Camera Switched",
        description: `Using ${newFacingMode === 'user' ? 'front' : 'back'} camera`,
        variant: "default"
      });
    } catch (error) {
      console.error('Error switching camera:', error);
      toast({
        title: "Switch Failed",
        description: "Could not switch camera",
        variant: "destructive"
      });
    }
  };
  
  // Toggle video
  const toggleVideo = () => {
    if (streamRef.current) {
      const videoTrack = streamRef.current.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setVideoEnabled(videoTrack.enabled);
      }
    }
  };
  
  // Toggle audio
  const toggleAudio = () => {
    if (streamRef.current) {
      const audioTrack = streamRef.current.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setAudioEnabled(audioTrack.enabled);
      }
    }
  };
  
  // Start streaming
  const goLive = async () => {
    if (!streamConfig.title) {
      toast({
        title: "Title Required",
        description: "Please enter a title for your stream",
        variant: "destructive"
      });
      return;
    }
    
    if (!isPreviewing) {
      await startPreview();
      if (!streamRef.current) return;
    }
    
    try {
      // Request wake lock
      await requestWakeLock();
      
      // Generate stream ID
      const newStreamId = `stream_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      setStreamId(newStreamId);
      
      // Initialize WebRTC peer connection
      peerConnectionRef.current = new RTCPeerConnection({
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' }
        ]
      });
      
      // Add tracks to peer connection
      streamRef.current?.getTracks().forEach(track => {
        peerConnectionRef.current?.addTrack(track, streamRef.current!);
      });
      
      // Start streaming via WebSocket
      startStream({
        streamId: newStreamId,
        ...streamConfig
      });
      
      setIsStreaming(true);
      
      // Start monitoring stats
      startStatsMonitoring();
      
      toast({
        title: "You're Live! 🎬",
        description: "Your stream is now live. Share the link with your audience!",
        variant: "default"
      });
    } catch (error) {
      console.error('Error starting stream:', error);
      toast({
        title: "Stream Failed",
        description: "Could not start the live stream. Please try again.",
        variant: "destructive"
      });
    }
  };
  
  // Stop streaming
  const stopStream = () => {
    if (streamId) {
      endStream(streamId);
    }
    
    // Close peer connection
    if (peerConnectionRef.current) {
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }
    
    // Stop preview
    stopPreview();
    
    // Release wake lock
    releaseWakeLock();
    
    setIsStreaming(false);
    setStreamId(null);
    
    toast({
      title: "Stream Ended",
      description: "Your live stream has ended",
      variant: "default"
    });
  };
  
  // Monitor stream stats
  const startStatsMonitoring = () => {
    const interval = setInterval(async () => {
      if (!peerConnectionRef.current || !isStreaming) {
        clearInterval(interval);
        return;
      }
      
      const stats = await peerConnectionRef.current.getStats();
      let bitrate = 0;
      let fps = 0;
      let resolution = '0x0';
      
      stats.forEach(report => {
        if (report.type === 'outbound-rtp' && report.mediaType === 'video') {
          bitrate = report.bytesSent ? (report.bytesSent * 8) / 1000 : 0;
          fps = report.framesPerSecond || 0;
        }
        if (report.type === 'media-source' && report.kind === 'video') {
          resolution = `${report.width}x${report.height}`;
        }
      });
      
      const newStats: StreamStats = {
        ...streamStats,
        bitrate: Math.round(bitrate),
        fps: Math.round(fps),
        resolution,
        duration: streamStats.duration + 1,
        networkQuality: bitrate > 3000 ? 'excellent' : bitrate > 1500 ? 'good' : bitrate > 500 ? 'fair' : 'poor'
      };
      
      setStreamStats(newStats);
      
      // Send stats via WebSocket
      if (streamId) {
        sendStreamStats(streamId, newStats);
      }
    }, 1000);
  };
  
  // Format duration
  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <Card className="bg-black/40 backdrop-blur-xl border-white/10">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radio className={isStreaming ? 'text-red-500 animate-pulse' : 'text-white'} />
            <span className="text-white">Go Live</span>
            {isStreaming && (
              <Badge variant="destructive" className="animate-pulse">
                LIVE
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            {connectionState === ConnectionState.CONNECTED && (
              <Badge variant="outline" className="text-green-400 border-green-400">
                <CheckCircle className="w-3 h-3 mr-1" />
                Connected
              </Badge>
            )}
            {connectionState === ConnectionState.RECONNECTING && (
              <Badge variant="outline" className="text-yellow-400 border-yellow-400">
                <AlertCircle className="w-3 h-3 mr-1 animate-spin" />
                Reconnecting...
              </Badge>
            )}
            {connectionState === ConnectionState.DISCONNECTED && (
              <Badge variant="outline" className="text-red-400 border-red-400">
                <WifiOff className="w-3 h-3 mr-1" />
                Disconnected
              </Badge>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Video Preview */}
        <div className="relative aspect-video bg-black/60 rounded-lg overflow-hidden">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay
            playsInline
            muted
          />
          
          {!isPreviewing && !isStreaming && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-2">
                <CameraOff className="w-16 h-16 text-white/40 mx-auto" />
                <p className="text-white/60">Camera preview will appear here</p>
              </div>
            </div>
          )}
          
          {/* Stream Stats Overlay */}
          {isStreaming && (
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm rounded-lg p-3 space-y-1">
              <div className="flex items-center gap-2 text-xs text-white">
                <Signal className="w-3 h-3" />
                <span>{streamStats.bitrate} kbps</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white">
                <Activity className="w-3 h-3" />
                <span>{streamStats.fps} fps</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white">
                <Monitor className="w-3 h-3" />
                <span>{streamStats.resolution}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white">
                <Eye className="w-3 h-3" />
                <span>{streamStats.viewers} viewers</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white">
                <Circle className="w-3 h-3" />
                <span>{formatDuration(streamStats.duration)}</span>
              </div>
            </div>
          )}
          
          {/* Network Quality Indicator */}
          {isStreaming && (
            <div className="absolute top-4 right-4">
              <Badge 
                variant="outline" 
                className={`
                  ${streamStats.networkQuality === 'excellent' ? 'text-green-400 border-green-400' : ''}
                  ${streamStats.networkQuality === 'good' ? 'text-blue-400 border-blue-400' : ''}
                  ${streamStats.networkQuality === 'fair' ? 'text-yellow-400 border-yellow-400' : ''}
                  ${streamStats.networkQuality === 'poor' ? 'text-red-400 border-red-400' : ''}
                `}
              >
                <Wifi className="w-3 h-3 mr-1" />
                {streamStats.networkQuality}
              </Badge>
            </div>
          )}
          
          {/* Control Buttons Overlay */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
            <Button
              size="icon"
              variant="outline"
              className="bg-black/60 backdrop-blur-sm border-white/20"
              onClick={toggleVideo}
              disabled={!isPreviewing && !isStreaming}
            >
              {videoEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
            </Button>
            
            <Button
              size="icon"
              variant="outline"
              className="bg-black/60 backdrop-blur-sm border-white/20"
              onClick={toggleAudio}
              disabled={!isPreviewing && !isStreaming}
            >
              {audioEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            </Button>
            
            {isMobile && (
              <Button
                size="icon"
                variant="outline"
                className="bg-black/60 backdrop-blur-sm border-white/20"
                onClick={switchCamera}
                disabled={!isPreviewing && !isStreaming}
              >
                <RotateCw className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
        
        {/* Permission Error */}
        {permissionError && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 mt-0.5" />
              <p className="text-sm text-red-400">{permissionError}</p>
            </div>
          </div>
        )}
        
        {/* Stream Configuration */}
        {!isStreaming && (
          <Tabs defaultValue="basic" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-white/5">
              <TabsTrigger value="basic">Basic</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
              <TabsTrigger value="privacy">Privacy</TabsTrigger>
            </TabsList>
            
            <TabsContent value="basic" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Stream Title *</Label>
                <Input
                  id="title"
                  placeholder="Enter your stream title..."
                  value={streamConfig.title}
                  onChange={(e) => setStreamConfig({...streamConfig, title: e.target.value})}
                  className="bg-white/5 border-white/10"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  placeholder="What's your stream about?"
                  value={streamConfig.description}
                  onChange={(e) => setStreamConfig({...streamConfig, description: e.target.value})}
                  className="bg-white/5 border-white/10"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select 
                  value={streamConfig.category}
                  onValueChange={(value) => setStreamConfig({...streamConfig, category: value})}
                >
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fashion">Fashion & Style</SelectItem>
                    <SelectItem value="beauty">Beauty & Makeup</SelectItem>
                    <SelectItem value="lifestyle">Lifestyle</SelectItem>
                    <SelectItem value="shopping">Shopping & Hauls</SelectItem>
                    <SelectItem value="tutorial">Tutorials</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>
            
            <TabsContent value="advanced" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="quality">Stream Quality</Label>
                <Select 
                  value={streamConfig.quality}
                  onValueChange={(value: any) => setStreamConfig({...streamConfig, quality: value})}
                >
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">Auto (Recommended)</SelectItem>
                    <SelectItem value="360p">360p - Low</SelectItem>
                    <SelectItem value="720p">720p - HD</SelectItem>
                    <SelectItem value="1080p">1080p - Full HD</SelectItem>
                    <SelectItem value="4K">4K - Ultra HD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="low-latency">Low Latency Mode</Label>
                <Switch
                  id="low-latency"
                  checked={streamConfig.lowLatency}
                  onCheckedChange={(checked) => setStreamConfig({...streamConfig, lowLatency: checked})}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="record">Record Stream</Label>
                <Switch
                  id="record"
                  checked={streamConfig.recordStream}
                  onCheckedChange={(checked) => setStreamConfig({...streamConfig, recordStream: checked})}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="chat">Enable Chat</Label>
                <Switch
                  id="chat"
                  checked={streamConfig.chatEnabled}
                  onCheckedChange={(checked) => setStreamConfig({...streamConfig, chatEnabled: checked})}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="donations">Enable Donations</Label>
                <Switch
                  id="donations"
                  checked={streamConfig.donationsEnabled}
                  onCheckedChange={(checked) => setStreamConfig({...streamConfig, donationsEnabled: checked})}
                />
              </div>
            </TabsContent>
            
            <TabsContent value="privacy" className="space-y-4">
              <div className="space-y-2">
                <Label>Who can watch your stream?</Label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="privacy"
                      value="public"
                      checked={streamConfig.privacy === 'public'}
                      onChange={(e) => setStreamConfig({...streamConfig, privacy: e.target.value as any})}
                      className="text-white"
                    />
                    <span className="text-sm text-white">Public - Anyone can watch</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="privacy"
                      value="followers"
                      checked={streamConfig.privacy === 'followers'}
                      onChange={(e) => setStreamConfig({...streamConfig, privacy: e.target.value as any})}
                      className="text-white"
                    />
                    <span className="text-sm text-white">Followers Only</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="privacy"
                      value="private"
                      checked={streamConfig.privacy === 'private'}
                      onChange={(e) => setStreamConfig({...streamConfig, privacy: e.target.value as any})}
                      className="text-white"
                    />
                    <span className="text-sm text-white">Private - Invite only</span>
                  </label>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        )}
        
        {/* Action Buttons */}
        <div className="flex gap-2">
          {!isStreaming && !isPreviewing && (
            <Button
              onClick={startPreview}
              className="flex-1 bg-white/10 hover:bg-white/20"
            >
              <Camera className="w-4 h-4 mr-2" />
              Start Preview
            </Button>
          )}
          
          {!isStreaming && isPreviewing && (
            <>
              <Button
                onClick={stopPreview}
                variant="outline"
                className="flex-1"
              >
                <X className="w-4 h-4 mr-2" />
                Stop Preview
              </Button>
              <Button
                onClick={goLive}
                className="flex-1 bg-red-500 hover:bg-red-600"
              >
                <Radio className="w-4 h-4 mr-2" />
                Go Live
              </Button>
            </>
          )}
          
          {isStreaming && (
            <Button
              onClick={stopStream}
              className="flex-1 bg-red-500 hover:bg-red-600"
            >
              <Square className="w-4 h-4 mr-2" />
              End Stream
            </Button>
          )}
        </div>
        
        {/* Share Link */}
        {isStreaming && streamId && (
          <div className="bg-white/5 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <div className="text-sm">
                <p className="text-white/60">Share your stream:</p>
                <p className="text-white font-mono text-xs mt-1">
                  {window.location.origin}/live/{streamId}
                </p>
              </div>
              <Button
                size="icon"
                variant="outline"
                onClick={() => {
                  navigator.clipboard.writeText(`${window.location.origin}/live/${streamId}`);
                  toast({
                    title: "Link Copied",
                    description: "Stream link copied to clipboard",
                    variant: "default"
                  });
                }}
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}