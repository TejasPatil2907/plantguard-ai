import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Home from './pages/Home';
import Detection from './pages/Detection';
import Chatbot from './pages/Chatbot';
import Treatment from './pages/Treatment';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import { useAuth } from './context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth" />;
  return children;
};

function App() {
  const { user } = useAuth();

  return (
    <div className="flex h-screen w-full bg-zinc-950 text-gray-200 overflow-hidden">
      {user && <Sidebar />}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Background Ambient Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-neon-green/5 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse-slow" />
        
        {user && <TopNav />}
        <main className={`flex-1 overflow-y-auto overflow-x-hidden ${user ? 'p-6 lg:p-10' : ''} z-10`}>
          <Routes>
            <Route path="/auth" element={!user ? <Auth /> : <Navigate to="/" />} />
            
            <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
            <Route path="/detect" element={<ProtectedRoute><Detection /></ProtectedRoute>} />
            <Route path="/chat" element={<ProtectedRoute><Chatbot /></ProtectedRoute>} />
            <Route path="/treatment" element={<ProtectedRoute><Treatment /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
