import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, UserPlus, Users, BadgeDollarSign, 
  CalendarCheck, GraduationCap, IdCard, Settings as SettingsIcon, Menu, X, Edit2, Loader2 
} from 'lucide-react';

import { AppState, View } from './types';
import { loadState, saveState, INITIAL_STATE } from './services/storageService';

import Dashboard from './components/Dashboard';
import Registration from './components/Registration';
import StudentList from './components/StudentList';
import Fees from './components/Fees';
import Attendance from './components/Attendance';
import Exams from './components/Exams';
import IDCards from './components/IDCards';
import Settings from './components/Settings';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Initial Data Load
  useEffect(() => {
    const init = async () => {
      const loadedState = await loadState();
      setState(loadedState);
      setIsLoaded(true);
    };
    init();
  }, []);

  // Auto-save effect (Debounced)
  const saveTimeoutRef = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!isLoaded) return;

    setIsSaving(true);
    clearTimeout(saveTimeoutRef.current);
    
    saveTimeoutRef.current = window.setTimeout(async () => {
      const result = await saveState(state);
      setIsSaving(false);
      if (!result.success && result.error) {
        console.error("Save Error:", result.error);
        // Optional: Notify user
      }
    }, 1000); // Wait 1s after last change before saving

    return () => clearTimeout(saveTimeoutRef.current);
  }, [state, isLoaded]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const NavItem = ({ view, icon: Icon, label }: { view: View; icon: any; label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        if (window.innerWidth < 768) setSidebarOpen(false);
      }}
      className={`flex items-center w-full px-6 py-3 text-left transition-colors ${
        currentView === view
          ? 'bg-brand-700 text-white border-r-4 border-white'
          : 'text-brand-100 hover:bg-brand-800'
      }`}
    >
      <Icon className="w-5 h-5 mr-3" />
      <span className="font-medium">{label}</span>
    </button>
  );

  if (!isLoaded) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-100 flex-col gap-4">
        <Loader2 className="w-12 h-12 text-brand-600 animate-spin" />
        <p className="text-slate-600 font-medium">Loading Database...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed md:relative z-30 w-64 h-full bg-brand-900 shadow-xl transition-transform duration-300 ease-in-out no-print`}
      >
        <div className="flex items-center justify-between p-6 border-b border-brand-700">
          <h1 className="text-xl font-bold text-white tracking-wider">RWES ADMIN</h1>
          <button onClick={toggleSidebar} className="md:hidden text-white">
            <X size={24} />
          </button>
        </div>
        <nav className="mt-6 flex flex-col gap-1">
          <NavItem view={View.DASHBOARD} icon={LayoutDashboard} label="Dashboard" />
          <NavItem view={View.REGISTRATION} icon={UserPlus} label="Registration" />
          <NavItem view={View.STUDENTS} icon={Users} label="Student DB" />
          <NavItem view={View.FEES} icon={BadgeDollarSign} label="Fees" />
          <NavItem view={View.ATTENDANCE} icon={CalendarCheck} label="Attendance" />
          <NavItem view={View.EXAMS} icon={GraduationCap} label="Exams & Results" />
          <NavItem view={View.ID_CARDS} icon={IdCard} label="ID Cards" />
          <NavItem view={View.SETTINGS} icon={SettingsIcon} label="Settings" />
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6 no-print">
          <div className="flex items-center">
            <button onClick={toggleSidebar} className="text-slate-500 hover:text-brand-600 focus:outline-none mr-4">
              <Menu size={24} />
            </button>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-slate-700">
                Session: <span className="text-brand-600">{state.session}</span>
              </h2>
              <button 
                onClick={() => setCurrentView(View.SETTINGS)}
                className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-brand-600 transition-colors"
                title="Edit Session"
              >
                <Edit2 size={16} />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {isSaving ? (
                <span className="text-xs text-brand-500 font-medium flex items-center animate-pulse">
                   <Loader2 size={12} className="mr-1 animate-spin" /> Saving...
                </span>
            ) : (
                <span className="text-xs text-slate-400">All changes saved</span>
            )}
            <div className="text-sm text-right">
              <p className="font-bold text-slate-800">Administrator</p>
              <p className="text-slate-500 text-xs">RWES Main Campus</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-600 font-bold">
              A
            </div>
          </div>
        </header>

        {/* View Content */}
        <main className="flex-1 overflow-auto p-4 md:p-8">
          {currentView === View.DASHBOARD && <Dashboard state={state} onViewChange={setCurrentView} />}
          {currentView === View.REGISTRATION && <Registration state={state} setState={setState} />}
          {currentView === View.STUDENTS && <StudentList state={state} setState={setState} />}
          {currentView === View.FEES && <Fees state={state} setState={setState} />}
          {currentView === View.ATTENDANCE && <Attendance state={state} setState={setState} />}
          {currentView === View.EXAMS && <Exams state={state} setState={setState} />}
          {currentView === View.ID_CARDS && <IDCards state={state} />}
          {currentView === View.SETTINGS && <Settings state={state} setState={setState} />}
        </main>
      </div>
    </div>
  );
};

export default App;