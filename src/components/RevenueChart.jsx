
import { BarChart, Bar, XAxis, YAxis,CartesianGrid,ResponsiveContainer, Tooltip } from 'recharts';
import {data} from '../assets/constant';

const RevenueChart = () => {
  return (
    <div
      className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-b-2xl border
      border-slate-200/50 dark:border-slate-700/50 p-4 overflow-auto">
      <div className="flex items-center justify-between mb-6 flex-wrap">
        <div>
          <h3 className="text-base md:text-xl font-bold text-slate-800 dark:text-white">
            Revenue Chart
          </h3>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
            Monthly revenue and expenses
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
            <div className="text-sm text-slate-600 dark:text-slate-300">
              <span>Revenue</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-slate-400 to-purple-500 rounded-full"></div>
            <div className="text-sm text-slate-600 dark:text-slate-300">
              <span>Expenses</span>
            </div>
          </div>
        </div>
      </div>
      <div className="h-80 w-auto">
         <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="4 4" stroke="#d1d5db" />
          <XAxis dataKey="month" stroke="#4b5563" />
          <YAxis stroke="#4b5563" />
          <Tooltip
            contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', borderColor: '#e5e7eb' }}
            itemStyle={{ color: '#374151' }}
          />
          <Bar
            dataKey="revenue"
            fill="url(#colorRevenue)"
            radius={[6, 6, 0, 0]}
          />
          <Bar
            dataKey="expenses"
            fill="url(#colorExpenses)"
            radius={[6, 6, 0, 0]}
          />

          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#818cf8" stopOpacity={0.6} />
            </linearGradient>
            <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity={0.9} />
              <stop offset="100%" stopColor="#6ee7b7" stopOpacity={0.6} />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RevenueChart
