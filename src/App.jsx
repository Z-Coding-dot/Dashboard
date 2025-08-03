import { useEffect, useState } from "react";
import Header from "./Sections/Header";
import Sidebar from "./Sections/Sidebar";
import Dashboard from "./Sections/Dashboard";

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [theme, setTheme] = useState("dark");
  const [currentPage, setCurrentPage] = useState("dashboard");

  const toggleDarkMode = () => setTheme(prevTheme => (prevTheme === "light" ? "dark" : "light"));

  useEffect(() => {
    const saveTheme = localStorage.getItem("theme");
    if(saveTheme){
      setTheme(theme);
    }
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);
  },[theme])


  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  
  return (
    <div
      className="min-h-screen bg-gradient-to-br form-slate-50 via-slate-50 to-slate-50
       dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500 ease-in-out">
      <div className="h-screen flex overflow-hidden relative">
        {/* Sidebar with absolute positioning when open */}
        <div className={`${sidebarOpen ? 'absolute inset-y-0 left-0 z-20' : 'relative z-20'}`}>
          <Sidebar sidebarOpen={sidebarOpen}
           currentPage={currentPage}
           toggleSidebar={toggleSidebar} />
        </div>
         
        <div className={`flex-1 flex flex-col overflow-hidden ${sidebarOpen ? 'z-10' : ''}`}>
          <Header
            toggleSidebar={toggleSidebar}
            sidebarOpen={sidebarOpen}
            toggleDarkMode={toggleDarkMode}
            currentTheme={theme}/>
          <main className="flex-1 overflow-y-auto bg-transparent">
            <div className="p-4 space-y-6">
              <Dashboard sidebarOpen={sidebarOpen} />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App
