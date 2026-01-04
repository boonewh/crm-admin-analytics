import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface TierChartProps {
  data: Record<string, number>;
}

const TIER_COLORS = {
  free: '#9CA3AF',      // Gray
  starter: '#3B82F6',   // Blue
  business: '#8B5CF6',  // Purple
  enterprise: '#10B981' // Green
};

const TIER_LABELS: Record<string, string> = {
  free: 'Free',
  starter: 'Starter ($14.99)',
  business: 'Business ($79)',
  enterprise: 'Enterprise ($499)'
};

export default function TierChart({ data }: TierChartProps) {
  const chartData = Object.entries(data).map(([tier, count]) => ({
    name: TIER_LABELS[tier] || tier,
    value: count,
    color: TIER_COLORS[tier as keyof typeof TIER_COLORS] || '#000'
  }));

  const totalCustomers = Object.values(data).reduce((a, b) => a + b, 0);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">Customer Distribution by Tier</h2>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ name, percent }) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>

      {/* Summary Table */}
      <div className="mt-6 border-t pt-4">
        <table className="w-full text-sm">
          <tbody>
            {chartData.map((tier) => (
              <tr key={tier.name} className="border-b last:border-0">
                <td className="py-2">
                  <span className="inline-block w-3 h-3 rounded-full mr-2" style={{ backgroundColor: tier.color }} />
                  {tier.name}
                </td>
                <td className="py-2 text-right font-medium">{tier.value.toLocaleString()}</td>
                <td className="py-2 text-right text-gray-600">
                  {((tier.value / totalCustomers) * 100).toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
