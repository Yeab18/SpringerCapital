import { RevenueByYear } from "@/types/revenue";

/**
 * Seed revenue figures.
 *
 * Modeled loosely after the seasonal pattern found in public Kaggle
 * e-commerce datasets (e.g. "Online Retail II" /
 * https://www.kaggle.com/datasets/mashlyn/online-retail-ii-uci), which
 * typically show a slower Q1, a mid-year plateau, and a strong Q4 run-up
 * driven by holiday shopping. The exact numbers below are randomized for
 * this demo — they are not pulled live from Kaggle.
 */
export const revenueSeed: RevenueByYear = {
  2022: [
    { label: "Jan", amount: 9800 },
    { label: "Feb", amount: 9200 },
    { label: "Mar", amount: 11400 },
    { label: "Apr", amount: 12100 },
    { label: "May", amount: 13600 },
    { label: "Jun", amount: 14200 },
    { label: "Jul", amount: 13900 },
    { label: "Aug", amount: 15300 },
    { label: "Sep", amount: 16800 },
    { label: "Oct", amount: 19700 },
    { label: "Nov", amount: 25100 },
    { label: "Dec", amount: 29800 },
  ],
  2023: [
    { label: "Jan", amount: 11200 },
    { label: "Feb", amount: 10500 },
    { label: "Mar", amount: 13100 },
    { label: "Apr", amount: 13800 },
    { label: "May", amount: 15400 },
    { label: "Jun", amount: 16100 },
    { label: "Jul", amount: 15600 },
    { label: "Aug", amount: 17200 },
    { label: "Sep", amount: 18900 },
    { label: "Oct", amount: 22000 },
    { label: "Nov", amount: 27600 },
    { label: "Dec", amount: 32900 },
  ],
  2024: [
    { label: "Jan", amount: 12700 },
    { label: "Feb", amount: 11900 },
    { label: "Mar", amount: 14600 },
    { label: "Apr", amount: 15300 },
    { label: "May", amount: 17100 },
    { label: "Jun", amount: 17900 },
    { label: "Jul", amount: 17300 },
    { label: "Aug", amount: 19100 },
    { label: "Sep", amount: 20800 },
    { label: "Oct", amount: 24300 },
    { label: "Nov", amount: 30500 },
    { label: "Dec", amount: 36200 },
  ],
};
