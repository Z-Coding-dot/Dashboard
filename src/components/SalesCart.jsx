import React from 'react'
import {data2} from '../assets/constant'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const SalesCart = () => {
    return (
        <div className='bg-white dark:bg-slate-900 p-6 backdrop:blur-xl rounded-b-2xl
              border border-slate-200/50 dark:border-slate-700/50 overflow-x-auto'>
            <div className="mb-6">
                <h3 className='text-base md:text-lg font-bold text-slate-800 dark:text-white '>Sales by Category</h3>
                <p className='text-xs md:text-sm text-slate-500 dark:text-slate-400'>Production Distribution</p>
            </div>
            <div className="h-55 w-100 md:w-100%">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data2}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            fill="#8884d8"
                            label
                        >
                            {data2.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className='space-y-3'>
                {data2.map((item, index) => (
                    <div key={index} className='flex items-center space-x-2'>
                        <div className='w-3 h-3 rounded-full' style={{ backgroundColor: item.color }}></div>
                        <span className='text-sm text-slate-700 dark:text-slate-300'>{item.name} ({item.value})</span>
                    </div>
                ))}

            </div>
        </div>
    )
}

export default SalesCart
