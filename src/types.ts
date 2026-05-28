export interface SlideData {
  id: number;
  title: string;
  type: string;
}

export interface MetricData {
  label: string;
  value: string;
  description?: string;
}

export interface ComparisonRow {
  feature: string;
  manual: string;
  zeroblanqueo: string;
  better: 'manual' | 'zeroblanqueo' | 'none';
}

export interface ProgressBarData {
  label: string;
  subLabel: string;
  value: number;
  colorClass: string;
}
