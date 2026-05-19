
import React from 'react';
import { User, UserRole } from '../types';
import { Bell, Search, Settings, ChevronDown } from 'lucide-react';

interface TopBarProps {
  user: User;
  setUser: (user: User) => void;
}

const TopBar: React.FC<TopBarProps> = ({ user, setUser }) => {
  const switchRole = () => {
    const roles = [UserRole.STUDENT, UserRole.ORGANIZER, UserRole.ADMIN];
    const nextRole = roles[(roles.indexOf(user.role) + 1) % roles.length];
    setUser({ ...user, role: nextRole });
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search events, students, records..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full cursor-pointer hover:bg-blue-100 transition-colors" onClick={switchRole}>
          <span className="text-xs font-bold uppercase tracking-wider">Switch Role: {user.role}</span>
        </div>
        
        <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-lg relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-lg">
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
};

export default TopBar;