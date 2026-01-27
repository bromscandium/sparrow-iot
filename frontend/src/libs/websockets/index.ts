type MessageHandler = (data: WebSocketMessage) => void;

export interface SensorUpdateMessage {
  type: 'sensor_update';
  device: number;
  sensor: string;
  value: number;
  status?: string;
}

export interface SnapshotMessage {
  type: 'snapshot';
  data: Record<string, unknown>;
}

export interface PongMessage {
  type: 'pong';
}

export interface AlertMessage {
  type: 'alert';
  alert_type: 'max_exceeded' | 'min_exceeded';
  device_id: number;
  device_name: string;
  sensor_name: string;
  value: number;
  threshold: number;
  message: string;
  notification_id: number;
}

export type WebSocketMessage = SensorUpdateMessage | SnapshotMessage | PongMessage | AlertMessage;

class WebSocketService {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 3000;
  private pingInterval: NodeJS.Timeout | null = null;
  private handlers: Set<MessageHandler> = new Set();

  private getToken(): string | null {
    if (typeof document === 'undefined') return null;
    const match = document.cookie.match(/ACCESS_TOKEN=([^;]+)/);
    return match ? match[1] : null;
  }

  private getWsUrl(): string {
    if (typeof window === 'undefined') return '';

    let baseUrl: string;
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (apiUrl) {
      const url = new URL(apiUrl);
      const protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
      baseUrl = `${protocol}//${url.host}/ws`;
    } else {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      baseUrl = `${protocol}//${window.location.host}/ws`;
    }

    const token = this.getToken();
    if (token) {
      return `${baseUrl}?token=${encodeURIComponent(token)}`;
    }
    return baseUrl;
  }

  connect(): void {
    if (this.ws?.readyState === WebSocket.OPEN) return;

    try {
      this.ws = new WebSocket(this.getWsUrl());

      this.ws.onopen = () => {
        this.reconnectAttempts = 0;
        this.startPing();
      };

      this.ws.onmessage = (event) => {
        try {
          const data: WebSocketMessage = JSON.parse(event.data);
          this.handlers.forEach((handler) => handler(data));
        } catch {}
      };

      this.ws.onclose = (event) => {
        this.stopPing();
        this.ws = null;

        if (event.code !== 4001 && this.reconnectAttempts < this.maxReconnectAttempts) {
          this.reconnectAttempts++;
          setTimeout(() => this.connect(), this.reconnectDelay);
        }
      };

      this.ws.onerror = () => {};
    } catch {}
  }

  disconnect(): void {
    this.stopPing();
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.reconnectAttempts = this.maxReconnectAttempts;
  }

  private startPing(): void {
    this.pingInterval = setInterval(() => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.ws.send('ping');
      }
    }, 30000);
  }

  private stopPing(): void {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }
  }

  subscribe(handler: MessageHandler): () => void {
    this.handlers.add(handler);
    return () => this.handlers.delete(handler);
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }
}

export const wsService = new WebSocketService();
