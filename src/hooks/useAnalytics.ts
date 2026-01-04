import { useState, useEffect } from 'react';
import { apiFetchJson } from '../lib/api';

interface AnalyticsOverview {
  total_tenants: number;
  by_tier: Record<string, number>;
  active_tenants: number;
  suspended_tenants: number;
  mrr: number;
  signups_last_30_days: number;
  generated_at: string;
}

interface PlatformHealth {
  failed_payments_count: number;
  suspended_count: number;
  revenue_at_risk: number;
  high_value_customers: Array<{
    tenant_id: number;
    email: string;
    company_name: string;
    tier: string;
    mrr: number;
    records: number;
  }>;
  upsell_opportunities: Array<{
    tenant_id: number;
    email: string;
    company_name: string;
    current_tier: string;
    suggested_tier: string;
    usage_percent: number;
  }>;
}

export function useAnalytics() {
  const [overview, setOverview] = useState<AnalyticsOverview | null>(null);
  const [health, setHealth] = useState<PlatformHealth | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [overviewData, healthData] = await Promise.all([
        apiFetchJson('/admin/analytics/overview'),
        apiFetchJson('/admin/analytics/health')
      ]);

      setOverview(overviewData);
      setHealth(healthData);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch analytics');
      console.error('Analytics fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return { overview, health, isLoading, error, refetch: fetchAnalytics };
}
