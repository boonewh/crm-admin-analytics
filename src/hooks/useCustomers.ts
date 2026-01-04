import { useState, useEffect } from 'react';
import { apiFetchJson } from '../lib/api';

export interface Customer {
  tenant_id: number;
  email: string;
  company_name: string;
  tier: string;
  status: string;
  created_at: string;
  records: number;
  storage_bytes: number;
  storage_gb: number;
  mrr: number;
  stripe_customer_id: string;
}

export interface CustomerFilters {
  tier?: string;
  status?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

export function useCustomers(filters: CustomerFilters = {}) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCustomers = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();

      if (filters.tier) params.append('tier', filters.tier);
      if (filters.status) params.append('status', filters.status);
      if (filters.sort) params.append('sort', filters.sort);
      if (filters.page) params.append('page', filters.page.toString());
      if (filters.limit) params.append('limit', filters.limit.toString());

      const data = await apiFetchJson(`/admin/analytics/customers?${params}`);

      setCustomers(data.customers);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch customers');
      console.error('Failed to fetch customers:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, [filters.tier, filters.status, filters.sort, filters.page]);

  return { customers, total, pages, isLoading, error, refetch: fetchCustomers };
}
