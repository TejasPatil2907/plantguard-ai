import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Calendar, MessageSquare, Zap, CloudRain, HeartPulse, LogOut } from 'lucide-react';

const Profile = () => {
  const { user, activities, logout } = useAuth();

  const getIcon = (type) => {
    switch(type) {
      case 'chat': return <MessageSquare size={16} />;
      case 'detection': return <Zap size={16} />;
      case 'weather': return <CloudRain size={16} />;
      case 'treatment': return <HeartPulse size={16} />;
      default: return <Calendar size={16} />;
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">User Profile</h1>
        <p className="text-zinc-400">Manage your account and view your activity history.</p>
      </div>

      <div className="glass-card p-8 flex items-center gap-6 border-neon-green/20">
        <div className="h-24 w-24 rounded-full bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center border-4 border-zinc-950 shadow-xl">
          <User size={40} className="text-zinc-950" />
        </div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-white">{user.name}</h2>
          <p className="text-zinc-400 mb-4">{user.email}</p>
          <span className="px-3 py-1 bg-white/10 text-neon-green text-xs rounded-full border border-neon-green/30 font-medium">
            {user.role}
          </span>
        </div>
        <button 
          onClick={logout}
          className="px-4 py-2 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-2 text-sm font-medium"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>

      <div>
        <h3 className="text-xl font-bold text-white mb-4">Activity History</h3>
        {activities.length === 0 ? (
          <div className="glass-card p-10 text-center text-zinc-500">
            No activity recorded yet. Start using the AI features to build your history!
          </div>
        ) : (
          <div className="space-y-4">
            {activities.map((act, i) => (
              <motion.div 
                key={act.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-5 flex items-start gap-4 hover:border-white/20 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-neon-green shrink-0">
                  {getIcon(act.type)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-medium text-white">{act.title}</h4>
                    <span className="text-xs text-zinc-500">
                      {new Date(act.timestamp).toLocaleDateString()} {new Date(act.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400">{act.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
