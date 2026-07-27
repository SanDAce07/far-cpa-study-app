import type { ContentArea } from "@/types";

export const areas: ContentArea[] = [
  {
    id: "area-1",
    title: "Area I - Financial Reporting",
    shortTitle: "Financial Reporting",
    weight: "30-40%",
    weightRange: [30, 40],
    description:
      "Foundational concepts and the preparation, presentation, and disclosure of complete financial statements.",
  },
  {
    id: "area-2",
    title: "Area II - Select Balance Sheet Accounts",
    shortTitle: "Balance Sheet Accounts",
    weight: "30-40%",
    weightRange: [30, 40],
    description:
      "Recognition, measurement, and disclosure for frequently tested assets, liabilities, equity, investments, and valuation-related account balances.",
  },
  {
    id: "area-3",
    title: "Area III - Select Transactions",
    shortTitle: "Select Transactions",
    weight: "25-35%",
    weightRange: [25, 35],
    description:
      "Transaction-level accounting for changes, contingencies, revenue, income taxes, fair value measurements, leases, and subsequent events.",
  },
];

export function getArea(areaId: string) {
  return areas.find((area) => area.id === areaId);
}
