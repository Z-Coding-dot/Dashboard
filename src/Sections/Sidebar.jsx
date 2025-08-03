import { ChevronDown, X, Zap } from 'lucide-react';
import { menuItems } from "../assets/constant";
import { useState } from 'react';

const Sidebar = ({sidebarOpen, currentPage, toggleSidebar}) => {

  const [openIndex, setOpenIndex] = useState(false);


  return (
    <div
      className={`${
        sidebarOpen ? "w-68" : "w-21"
      } bg-white dark:bg-slate-900 transition-all duration-500 ease-in-out
        border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col h-full`}>
      {/* Logo Section */}
      <div className="z-50 p-6 border-b border-slate-200/50 dark:border-slate-7000/50">
        <div className="flex items-center space-x-3">
          <div
            className="flex items-center justify-center size-10 bg-gradient-to-r
           from-blue-600 to-purple-600 rounded-xl shadow-lg"
          >
            <Zap className="size-6 text-white" />
          </div>
          {sidebarOpen && (
            <div className="flex-1 min-w-0 transition-all duration-500 ease-in-out">
              <p className="md:text-xl font-bold text-slate-800 dark:text-white truncate">
                Ziaulhaq Parsa
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Admin Panel
              </p>
            </div>
          )}
          {sidebarOpen && (
            <button
              onClick={toggleSidebar}
              className=" text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-slate-100 mb-3
                 transition-colors duration-500  cursor-pointer">
              <X className="size-5" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation Section */}
      <nav className="z-50 flex-1 flex flex-col p-4 space-y-3 overflow-y-auto dark:text-white">
        {/* Dynamic Navigation Items */}
        {menuItems.map((item, idx) => (
          <div key={idx}>
            <button
              onClick={() => setOpenIndex(openIndex === idx ? true : idx)}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition-all
               duration-500 ease-in-out ${
                 currentPage === item.id || item.active
                   ? "bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-blue-500/25 text-white"
                   : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50"
               }`}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="size-5" />
                {sidebarOpen && (
                  <>
                    <span className="text-sm md:text-md font-medium ml-2">{item.label}</span>

                    {item.badge && (
                      <span className="px-2 text-xs py-1 bg-red-500 rounded-full text-white">
                        {item.badge}
                      </span>
                    )}
                    {item.count && (
                      <span className="px-2 text-xs py-1 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full">
                        {item.count}
                      </span>
                    )}
                  </>
                )}
              </div>
              {item.submenu && sidebarOpen && (
                <ChevronDown
                  className={`size-5 transition-transform duration-700 ease-in-out ${
                    openIndex === idx ? "rotate-180" : "rotate-0"
                  } `}
                />
              )}
            </button>

            {/* Submenu */}
            {item.submenu && openIndex === idx && (
              <div className="ml-8 mt-2 space-y-1">
                {item.submenu.map((subItem, index) => (
                  <button
                    className="w-full text-sm flex items-center p-2 md:text-base rounded-xl transition-all duration-500 ease-in-out
                   hover:bg-slate-100 dark:hover:bg-slate-800/50"
                    key={index}
                  >
                    {subItem.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
      {/* User section */}

      {sidebarOpen && (
        <div className="z-50 p-4 border-t border-slate-200/50 dark:border-slate-700/50">
          <div className="flex items-center bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 space-x-3">
            <img
              src="./profile.jpg"
              alt="User Profile"
              className="rounded-full size-10 ring-2 ring-blue-500"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-800 dark:text-white">
                Ziaulhaq Parsa
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Administrator
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Sidebar
