import { Link, useLocation } from 'react-router-dom';
import { Home, ScanFace, LayoutDashboard, MessageSquare, Sprout, Settings, CloudRain, HeartPulse } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { name: 'Overview', path: '/', icon: Home },
    { name: 'Detection', path: '/detect', icon: ScanFace },
    { name: 'AI Chatbot', path: '/chat', icon: MessageSquare },
    { name: 'Treatments', path: '/treatment', icon: HeartPulse },
  ];

  return (
    <aside className="w-64 border-r border-white/10 bg-zinc-950/50 backdrop-blur-xl flex flex-col hidden md:flex shrink-0">
      <div className="p-6 flex items-center gap-3 border-b border-white/5">
        <div className="w-10 h-10 rounded-xl bg-neon-green/20 flex items-center justify-center border border-neon-green/30">
          <Sprout className="text-neon-green" size={24} />
        </div>
        <div>
          <h1 className="font-bold text-lg text-white tracking-wide">PlantGuard<span className="text-neon-green">AI</span></h1>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4 px-3">
          Modules
        </div>
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`relative flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 group ${
                isActive ? 'text-white' : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 bg-neon-green/10 border border-neon-green/30 rounded-xl"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <link.icon size={20} className={`relative z-10 ${isActive ? 'text-neon-green' : 'group-hover:text-neon-green transition-colors'}`} />
              <span className="relative z-10 font-medium">{link.name}</span>
            </Link>
          );
        })}
      </nav>

    </aside>
  );
};

export default Sidebar;
