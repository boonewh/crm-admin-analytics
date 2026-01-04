import { Link } from 'react-router-dom';

interface HealthAlertsProps {
  data: {
    failed_payments_count: number;
    suspended_count: number;
    revenue_at_risk: number;
    upsell_opportunities: Array<{
      tenant_id: number;
      email: string;
      current_tier: string;
      suggested_tier: string;
      usage_percent: number;
    }>;
  };
}

export default function HealthAlerts({ data }: HealthAlertsProps) {
  const hasAlerts = data.failed_payments_count > 0 ||
                    data.suspended_count > 0 ||
                    data.upsell_opportunities.length > 0;

  if (!hasAlerts) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <div className="flex items-center gap-3">
          <span className="text-3xl">✅</span>
          <div>
            <h3 className="text-lg font-semibold text-green-900">All Systems Healthy</h3>
            <p className="text-sm text-green-700">No payment issues or critical alerts</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Platform Health</h2>

      {/* Failed Payments Alert */}
      {data.failed_payments_count > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">⚠️</span>
            <div className="flex-1">
              <h4 className="font-semibold text-red-900">Failed Payments</h4>
              <p className="text-sm text-red-700">
                {data.failed_payments_count} customer{data.failed_payments_count > 1 ? 's' : ''} with payment issues
              </p>
              <p className="text-sm text-red-600 mt-1">
                Revenue at risk: ${data.revenue_at_risk.toFixed(2)}/month
              </p>
            </div>
            <Link
              to="/customers?status=suspended"
              className="text-sm text-red-600 hover:text-red-800 font-medium"
            >
              View →
            </Link>
          </div>
        </div>
      )}

      {/* Upsell Opportunities */}
      {data.upsell_opportunities.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">📈</span>
            <div className="flex-1">
              <h4 className="font-semibold text-blue-900">Upsell Opportunities</h4>
              <p className="text-sm text-blue-700 mb-3">
                {data.upsell_opportunities.length} customer{data.upsell_opportunities.length > 1 ? 's' : ''} ready to upgrade
              </p>

              {/* Show top 3 opportunities */}
              <div className="space-y-2">
                {data.upsell_opportunities.slice(0, 3).map((opp) => (
                  <div key={opp.tenant_id} className="bg-white rounded p-3 text-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{opp.email}</p>
                        <p className="text-gray-600">
                          {opp.current_tier} → {opp.suggested_tier}
                          <span className="ml-2 text-blue-600">({opp.usage_percent.toFixed(0)}% usage)</span>
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {data.upsell_opportunities.length > 3 && (
                <Link
                  to="/customers?tier=starter&sort=usage_desc"
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium mt-2 inline-block"
                >
                  View all {data.upsell_opportunities.length} opportunities →
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
