export interface MedicalMetrics {
  age?: number;
  sex?: string;

  bmi?: number;

  systolicBP?: number;
  diastolicBP?: number;

  hba1c?: number;

  fastingBloodSugar?: number;

  totalCholesterol?: number;

  ldl?: number;

  hdl?: number;

  triglycerides?: number;
}

export interface HealthMarker {
  name: string;
  value: string;
  status:
    | 'normal'
    | 'low'
    | 'high'
    | 'critical'
    | 'borderline';

  insight: string;
}

export interface HealthProfile {
  metabolicHealth: string;
  cardiovascularHealth: string;

  strengths: string[];
  concerns: string[];
  riskFactors: string[];

  summary: string;
}

export interface ReportAnalysis {
  metrics: MedicalMetrics;

  markers: HealthMarker[];

  healthProfile: HealthProfile;

  risks: string[];

  recommendations: string[];

  urgentFlags: string[];
}