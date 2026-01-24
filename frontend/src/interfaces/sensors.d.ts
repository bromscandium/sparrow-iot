export interface SensorCreate {
  name?: string;
  type?: string;
  unit?: string;
  min_value?: number;
  max_value?: number;
}

export interface SensorUpdate {
  name?: string;
  type?: string;
  unit?: string;
  min_value?: number;
  max_value?: number;
  enabled?: boolean;
}

export interface SensorRead {
  id: number;
  name: string;
  type: string;
  unit: string;
  current_value: number | null;
  min_value: number | null;
  max_value: number | null;
  status: string;
  enabled: boolean;
  last_updated: string | null;
}
