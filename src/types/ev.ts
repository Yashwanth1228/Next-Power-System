export interface EVConversionStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface EVOverviewData {
  title: string;
  tagline: string;
  summary: string;
  conceptSteps: EVConversionStep[];
  notice: string;
}
