export interface SensorCreate {
  name?: string;
  type?: string;
  unit?: string;
}

export interface SensorUpdate {
  name?: string;
  type?: string;
  unit?: string;
  enabled?: boolean;
}

export interface SensorRead {
  id: number;
  name: string;
  type: string;
  unit: string;
  current_value: number | null;
  status: string;
  enabled: boolean;
  last_updated: string | null;
}
