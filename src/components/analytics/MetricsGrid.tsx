interface MetricsGridProps {
  data: {
    total_tenants: number;
    active_tenants: number;
    mrr: number;
    signups_last_30_days: number;
    by_tier: Record<string, number>;
  };
}

export default function MetricsGrid({ data }: MetricsGridProps) {
  const payingCustomers = (data.by_tier.starter || 0) + (data.by_tier.business || 0) + (data.by_tier.enterprise || 0);

  const metrics = [
    {
      label: 'Total Customers',
      value: data.total_tenants.toLocaleString(),
      trend: `${data.signups_last_30_days} new this month`,
      icon: '👥',
      color: 'blue'
    },
    {
      label: 'Active Customers',
      value: data.active_tenants.toLocaleString(),
      trend: `${((data.active_tenants / data.total_tenants) * 100).toFixed(1)}% active`,
      icon: '✅',
      color: 'green'
    },
    {
      label: 'Monthly Revenue (MRR)',
      value: `$${data.mrr.toLocaleString()}`,
      trend: `$${(data.mrr * 12).toLocaleString()} ARR`,
      icon: '💰',
      color: 'emerald'
    },
    {
      label: 'Paying Customers',
      value: payingCustomers.toLocaleString(),
      trend: `${data.by_tier.free || 0} on free tier`,
      icon: '💳',
      color: 'purple'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className={`bg-white rounded-lg shadow p-6 border-l-4 border-${metric.color}-500`}
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">{metric.label}</p>
            <span className="text-2xl">{metric.icon}</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{metric.value}</p>
          <p className="text-sm text-gray-500 mt-1">{metric.trend}</p>
        </div>
      ))}
    </div>
  );
}
