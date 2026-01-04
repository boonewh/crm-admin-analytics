import { useRevenue } from '../hooks/useRevenue';
import RevenueChart from '../components/analytics/RevenueChart';
import LoadingSpinner from '../components/LoadingSpinner';

export default function RevenuePage() {
  const { revenue, isLoading, error } = useRevenue();

  if (isLoading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          Error loading revenue data: {error}
        </div>
      </div>
    );
  }

  if (!revenue) {
    return <div className="p-6 text-gray-500">No revenue data available</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Revenue Analytics</h1>

      {/* Key Revenue Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600">Monthly Recurring Revenue</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">${revenue.mrr.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600">Annual Recurring Revenue</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">${revenue.arr.toLocaleString()}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600">Churn Rate</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{revenue.churn_rate.toFixed(1)}%</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-sm text-gray-600">Customer LTV</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">${revenue.estimated_ltv.toFixed(0)}</p>
        </div>
      </div>

      {/* Revenue Chart */}
      <RevenueChart data={revenue.monthly_trend} />

      {/* Revenue by Tier */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Revenue by Tier</h2>
        <div className="space-y-3">
          {Object.entries(revenue.by_tier).map(([tier, amount]) => (
            <div key={tier} className="flex items-center justify-between">
              <span className="capitalize font-medium">{tier}</span>
              <div className="flex items-center gap-4">
                <div className="w-64 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(amount / revenue.mrr) * 100}%` }}
                  />
                </div>
                <span className="font-bold w-24 text-right">${amount.toLocaleString()}</span>
                <span className="text-sm text-gray-600 w-16 text-right">
                  {((amount / revenue.mrr) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
