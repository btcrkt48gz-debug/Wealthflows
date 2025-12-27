import { useQuery } from "@tanstack/react-query";
import { Transaction } from "@shared/schema";

// Mock data for demo
const mockTransactions: Transaction[] = [
  {
    id: 1,
    provider: "cashapp",
    description: "Payment received",
    amount: "150.00",
    type: "incoming",
    status: "completed",
    date: new Date(Date.now() - 1000 * 60 * 60),
  },
  {
    id: 2,
    provider: "cashapp",
    description: "Fee charged",
    amount: "5.00",
    type: "outgoing",
    status: "completed",
    date: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: 3,
    provider: "cashapp",
    description: "Transfer out",
    amount: "100.00",
    type: "outgoing",
    status: "completed",
    date: new Date(Date.now() - 1000 * 60 * 60 * 3),
  },
];

export function useTransactions(provider?: string) {
  const queryKey = ["/api/transactions", provider];
  
  return useQuery({
    queryKey,
    queryFn: async () => {
      return mockTransactions;
    },
  });
}

export function useTransactionStats(provider?: string) {
  const queryKey = ["/api/transactions/stats", provider];

  return useQuery({
    queryKey,
    queryFn: async () => {
      return {
        totalBalance: "15450.00",
        incoming: "8500.00",
        outgoing: "2105.00",
      };
    },
  });
}
