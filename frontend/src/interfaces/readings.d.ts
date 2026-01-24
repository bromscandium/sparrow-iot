export interface ReadingCreate {
  value: number;
  raw_payload?: string;
}

export interface ReadingRead {
  id: number;
  value: number;
  timestamp: string;
  raw_payload?: string;
}

export interface SensorReading {
  value: number;
  timestamp: string;
}
