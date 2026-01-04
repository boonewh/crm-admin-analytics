import { useAnalytics } from '../hooks/useAnalytics';
import MetricsGrid from '../components/analytics/MetricsGrid';
import HealthAlerts from '../components/analytics/HealthAlerts';
import TierChart from '../components/analytics/TierChart';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AnalyticsPage() {
  const { overview, health, isLoading, error, refetch } = useAnalytics();

  if (isLoading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          Error loading analytics: {error}
          <button
            onClick={refetch}
            className="ml-4 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!overview || !health) {
    return <div className="p-6 text-gray-500">No data available</div>;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Platform Analytics</h1>
        <button
          onClick={refetch}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Key Metrics Cards */}
      <MetricsGrid data={overview} />

      {/* Health Alerts */}
      <HealthAlerts data={health} />

      {/* Tier Distribution Chart */}
      <TierChart data={overview.by_tier} />
    </div>
  );
}
