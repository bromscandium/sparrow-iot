export interface SensorCreate {
  name: string;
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
  icon?: string;
  color?: string;
}

export interface SensorRead {
  id: number;
  name: string;
  type: string;
  unit: string;
  current_value: number | null;
  status: string;
  min_value: number | null;
  max_value: number | null;
  enabled: boolean;
  last_updated: string | null;
}
