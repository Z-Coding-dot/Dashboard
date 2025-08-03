import { Bell, ChevronDown, Filter, Menu, MoonIcon, Plus, Search, Settings, Sun } from 'lucide-react'

const Header = ({ toggleSidebar, toggleDarkMode, currentTheme, }) => {
    return (
        <div className={`z-10 bg-white/80 dark:bg-slate-900/80 shadow-lg px-6 py-5 backdrop:blur-xl border-b border-slate-200/50
                             dark:border-slate-700/50`}>
            <div className="z-5 flex items-center justify-between"> 
                {/* Left Section  */}
                <div className="z-10 flex items-center space-x-3">
                    <button onClick={toggleSidebar} className=' text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-slate-100
                 transition-colors duration-500  cursor-pointer' >
                        <Menu className="size-5" />
                    </button>
                    <div className='hidden md:block'>
                        <h1 className='text-2xl font-bold text-slate-800 dark:text-white'>Dashboard</h1>
                        <p className='text-sm font-medium text-slate-500 dark:text-slate-400'>Welcome back, Parsa here's what's new for you </p>
                    </div>
                </div>
                {/* Center Section  */}
                <div className="z-10 hidden lg:block flex-1 max-w-md mx-8">
                    <div className="relative">
                        <Search className='size-5 absolute text-slate-500 dark:text-slate-400 left-3 top-1/2 transform -translate-y-1/2' />
                        <input type="text" placeholder='Search Anything...'
                            className='w-full py-2.5 pl-10 text-sm border border-slate-200 bg-slate-100 dark:bg-slate-800 transition-all focus:border-transparent
                                 rounded-xl focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-white placeholder-slate-500' />
                        <button className='text-slate-500 dark:text-slate-400 hover:text-slate-400 dark:hover:text-slate-300 cursor-pointer'>
                            <Filter className='size-5 absolute right-3 top-1/2 transform -translate-y-1/2' />
                        </button>
                    </div>
                </div>

                {/* Right Section */}
                <button className='z-10 flex items-center mx-auto sm:mr-3 text-white '>
                    <div className='hidden lg:flex items-center px-4 py-2 space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl
                    hover:shadow-lg duration-500 transition-all'>
                        <Plus className='size-5'/>
                        <span className='text-sm font-medium
                        '>New</span>
                    </div>
                </button>

                {/* Toggle Light and Dark Mode */}
                <button onClick={toggleDarkMode} className=' text-slate-600 dark:text-slate-300 rounded-xl p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer'>
                   {currentTheme === "dark" ?  <Sun className='size-5'/> : <MoonIcon className='size-5' />}
                </button>

                {/* Notification */}

                <button className='relative text-slate-600 dark:text-slate-300 rounded-xl p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer'>
                        <Bell className='size-5' />
                        <span className='absolute -top-2 right-0 size-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center'>3</span>
                </button>

                {/* Settings */}
                <button className='hidden sm:block mx-2 text-slate-600 dark:text-slate-300 rounded-xl p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer'>
                    <Settings className='size-5'/>
                </button>

                {/* User Profile */}
                <div className='flex mx-auto sm:mr-8 items-center space-x-3 dark:text-white text-slate-800 border-l border-slate-200 dark:border-slate-700 pl-3'>
                    <img src="./profile.jpg" 
                    alt="User Profile"
                    className='size-8 rounded-full ring-2 ring-blue-500' />
                    <div className='hidden md:flex flex-col gap-1'>
                        <p className='text-sm font-medium truncate'>Ziaulhaq Parsa</p>
                        <p className='text-xs font-medium truncate sm:mb-2 md:mb-0 text-slate-500 dark:text-slate-400'>Admin</p>
                    </div>
                    <ChevronDown className='size-4 truncate'/>
                </div>
            </div>

        </div>
    )
}

export default Header
