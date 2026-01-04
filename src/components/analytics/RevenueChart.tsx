import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface RevenueChartProps {
  data: Array<{ month: string; revenue: number }>;
}

export default function RevenueChart({ data }: RevenueChartProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-4">Revenue Trend (6 Months)</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={(value) => `$${(value || 0).toLocaleString()}`} />
          <Tooltip formatter={(value: number | undefined) => `$${(value || 0).toLocaleString()}`} />
          <Legend />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#3B82F6"
            strokeWidth={2}
            name="Monthly Revenue"
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Growth Indicator */}
      <div className="mt-4 pt-4 border-t">
        {data.length >= 2 && (
          <div className="flex items-center gap-2">
            {(() => {
              const growth = ((data[data.length - 1].revenue - data[data.length - 2].revenue) / data[data.length - 2].revenue) * 100;
              const isPositive = growth > 0;
              return (
                <>
                  <span className={`text-2xl ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                    {isPositive ? '↗' : '↘'}
                  </span>
                  <p className="text-sm">
                    <span className={`font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                      {Math.abs(growth).toFixed(1)}%
                    </span>
                    <span className="text-gray-600 ml-1">month-over-month</span>
                  </p>
                </>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
}
