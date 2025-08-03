import { MoreHorizontal, TrendingDown, TrendingUp } from 'lucide-react'
import { recentOrders } from '../assets/constant';
import { topProducts } from '../assets/constant';

const TableSection = () => {

    const getStatusColor = (status) => {
        switch (status) {
            case "completed":
                return "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-400";
            case "pending":
                return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-400";
            case "cancelled":
                return "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-400";
            default:
                return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400";
        }
    }

    return (
        <div className="space-y-6">
            {/* Recent Orders */}
            <div
                className="bg-white/80 dark:bg-slate-900/80 p-4 rounded-b-2xl backdrop:blur-2xl
                            border border-slate-200/50 dark:border-slate-700/50 overflow-hidden"
            >
                <div className="p-4 border-b border-slate-200/50 dark:border-slate-700/50">
                    <div className="flex items-center justify-between flex-wrap">
                        <div>
                            <h3 className="text-sm sm:text-lg font-bold text-slate-800 dark:text-white">
                                Recent Orders
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                Latest Customer Orders
                            </p>
                        </div>
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                            View All
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full mb-5">
                        <thead>
                            <tr>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-white">
                                    Order ID
                                </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-white">
                                    Customer
                                </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-white">
                                    Product
                                </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-white">
                                    Amount
                                </th>
                                <th className="text-left p-4 text-sm font-semibold text-slate-600 dark:text-white">
                                    Date
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((order, index) => (
                                <tr
                                    key={index}
                                    className="border-b border-slate-200/50 dark:border-slate-700/50 hover:bg-slate-50/50
                                            dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="p-3">
                                        <span className="text-sm font-medium text-blue-500">
                                            {order.id}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <span className="text-xs sm:text-sm text-slate-800 dark:text-white">
                                            {order.customer}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <span className="text-xs sm:text-sm text-slate-800 dark:text-white">
                                            {order.product}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <span className="text-xs sm:text-sm text-slate-800 dark:text-white">
                                            {order.amount}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <span
                                            className={`text-slate-400 dark:text-white font-medium text-xs px-2
                                             py-1 rounded-full ${getStatusColor(order.status)} `}>
                                            {order.date}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <span className="text-xs sm:text-sm text-slate-800 dark:text-white">
                                            <MoreHorizontal className="size-4" />
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Top Products */}
                <div
                    className="bg-white/80 dark:bg-slate-900/80 backdrop:blur-2xl rounded-2xl border
                        border-slate-200/50 dark:border-slate-700/50 overflow-auto ">
                    <div className="sm:p-4 p-2 border-b border-slate-200/50 dark:border-slate-700/50">
                        <div className="flex items-center justify-between flex-wrap mt-5">
                            <div>
                                <h3 className="text-sm sm:text-lg font-bold text-slate-800 dark:text-white">
                                    Top Products
                                </h3>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                                Best performing products
                            </p>
                        </div>
                        <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
                            View All
                        </button>
                    </div>
                    {/* Dynamic Data */}
                    <div className="sm:p-4 p-2 space-y-4">
                        {topProducts.map((product, index) => (
                            <div
                                key={index}
                                className="flex flex-wrap items-center justify-between p-4 rounded-xl hover:bg-slate-50
                                         dark:hover:bg-slate-800/50 transition-colors">
                                <div className="flex-1">
                                    <h4 className="text-xs font-medium text-slate-800 dark:text-white">
                                        {product.name}
                                    </h4>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        {product.sales}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-semibold text-slate-800 dark:text-white">
                                        {product.revenue}{" "}
                                    </p>
                                </div>
                                <div className="flex items-center space-x-1">
                                   {product.trend === 'up' ? ( <TrendingUp className="size-4 text-green-500" />)
                                                      : <TrendingDown className='size-4 text-red-500' />}
                                    <span className={`text-xs font-medium text-slate-500 dark:text-slate-400 ${product.trend === 'up' ? 
                                        'text-green-500' : 'text-red-500'
                                    }`}>
                                        {product.change}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TableSection
