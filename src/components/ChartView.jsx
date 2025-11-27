import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import { formatCurrency } from '../utils/formatCurrency';

const COLORS = ['#FFC300', '#FF7A00', '#4ADE80', '#60A5FA', '#F97373', '#A855F7'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;

  const data = payload[0].payload;

  return (
    <div className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 text-xs shadow-soft">
      <p className="font-medium mb-1">{data.name}</p>
      <p className="text-zinc-300">{formatCurrency(data.value)}</p>
      {data.percentage != null && (
        <p className="text-zinc-400">{data.percentage.toFixed(1)}%</p>
      )}
    </div>
  );
};

const ChartView = ({ expenses }) => {
  if (!expenses.length) {
    return (
      <div className="border border-zinc-800 rounded-2xl p-4 md:p-5 bg-zinc-950">
        <h2 className="text-sm md:text-base font-semibold mb-2">
          Category-wise Overview
        </h2>
        <p className="text-xs md:text-sm text-zinc-400">
          Add some expenses to see a visual breakdown by category.
        </p>
      </div>
    );
  }

  const totalsByCategory = expenses.reduce((acc, expense) => {
    const key = expense.category || 'Uncategorized';
    acc[key] = (acc[key] || 0) + Number(expense.amount || 0);
    return acc;
  }, {});

  const totalAmount = Object.values(totalsByCategory).reduce(
    (sum, val) => sum + val,
    0
  );

  const data = Object.entries(totalsByCategory).map(([name, value]) => ({
    name,
    value,
    percentage: totalAmount ? (value / totalAmount) * 100 : 0,
  }));

  return (
    <section className="border border-zinc-800 rounded-2xl p-4 md:p-5 bg-zinc-950 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-sm md:text-base font-semibold">
            Category-wise Overview
          </h2>
          <p className="text-xs md:text-sm text-zinc-400">
            Total spent: <span className="text-mustard font-medium">{formatCurrency(totalAmount)}</span>
          </p>
        </div>
      </div>
      <div className="w-full h-64 md:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${entry.name}`}
                  fill={COLORS[index % COLORS.length]}
                  stroke="#020617"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              iconType="circle"
              wrapperStyle={{ fontSize: '11px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default ChartView;
