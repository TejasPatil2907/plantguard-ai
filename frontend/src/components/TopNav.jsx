import { Bell, Search, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const TopNav = () => {
  const { user } = useAuth();

  return (
    <header className="h-20 w-full border-b border-white/5 bg-zinc-950/80 backdrop-blur-md flex items-center justify-between px-6 lg:px-10 shrink-0 z-20 sticky top-0">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-zinc-500 group-focus-within:text-neon-green transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-white/10 rounded-xl leading-5 bg-white/5 text-zinc-300 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-neon-green focus:border-neon-green sm:text-sm transition-all duration-300"
            placeholder="Search for diseases, treatments..."
          />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-4">
        <button className="relative p-2 text-zinc-400 hover:text-white transition-colors rounded-full hover:bg-white/5">
          <Bell size={20} />
          <span className="absolute top-1.5 right-2 block h-2 w-2 rounded-full bg-neon-green ring-2 ring-zinc-950"></span>
        </button>
        
        <div className="h-8 w-px bg-white/10 mx-2"></div>
        
        <Link to="/profile" className="flex items-center gap-3 cursor-pointer group hover:bg-white/5 p-2 rounded-xl transition-colors">
          <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center border-2 border-transparent group-hover:border-neon-green transition-all">
            <User size={18} className="text-zinc-950" />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-white">{user?.name || 'Guest User'}</p>
            <p className="text-xs text-zinc-400">{user?.role || 'Researcher'}</p>
          </div>
        </Link>
      </div>
    </header>
  );
};

export default TopNav;
