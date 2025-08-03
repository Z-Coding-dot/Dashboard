import { Clock } from 'lucide-react'
import {activities} from '../assets/constant';

const ActivityFeed = () => {
  return (
    <div className='bg-white/-80 dark:bg-slate-900/80 backdrop-blur-xl rounded-2xl border
       border-slate-200/50 dark:border-slate-700/50 '>
       <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
          <div>
           <h2 className='text-sm sm:text-lg font-bold text-slate-800 dark:text-white'>Activity Feed</h2>
           <p className='text-xs sm:text-sm text-slate-500 dark:text-slate-400'>Recent System Activities</p>
          </div>
          <button className='text-sm font-medium text-blue-600 hover:text-blue-700'>View All</button>
       </div>
       <div className="sm:p-6 p-2">
        <div className="space-y-4">
         {activities.map((activity, index) => (
           <div key={index} className="flex items-start space-x-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
             <div className={`p-2 rounded-lg ${activity.bgColor}`}>
              <activity.icon className={`size-5 ${activity.color}`}/>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className='text-sm font-semibold text-slate-800 dark:text-white'>{activity.title}</h4>
                <p className='text-sm text-slate-600 dark:text-slate-400 truncate'>{activity.description}</p>
                <div className='flex items-center-safe space-x-1 mt-1'>
                  <Clock className='w-4 text-slate-400'/>
                  <span className='text-xs text-slate-500 dark:text-slate-400'>{activity.time}</span>
                </div>
              </div>
          </div>
         ))}
        </div>
       </div>
    </div>
  )
}

export default ActivityFeed
