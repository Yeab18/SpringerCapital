export type FiscalYear = 2022 | 2023 | 2024;

export interface MonthlyRevenue {
  label: string;
  amount: number;
}

export type RevenueByYear = Record<FiscalYear, MonthlyRevenue[]>;

export type GraphKind = "bars" | "trend" | "share";
