export interface TelecomServiceItem {
  id: string;
  code?: string;
  name: string;
  category: "piu_unit" | "service_offering";
  description: string;
  details?: string[];
}
