import { useState, useEffect } from 'react';
import { apiFetchJson } from '../lib/api';

interface RevenueData {
  mrr: number;
  arr: number;
  by_tier: Record<string, number>;
  monthly_trend: Array<{ month: string; revenue: number }>;
  churn_rate: number;
  estimated_ltv: number;
}

export function useRevenue() {
  const [revenue, setRevenue] = useState<RevenueData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRevenue = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await apiFetchJson('/admin/analytics/revenue');
      setRevenue(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch revenue data');
      console.error('Failed to fetch revenue:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRevenue();
  }, []);

  return { revenue, isLoading, error, refetch: fetchRevenue };
}
