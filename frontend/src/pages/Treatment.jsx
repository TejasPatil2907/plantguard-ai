import { useState } from 'react';
import { Shield, Droplets, LeafyGreen, CheckCircle2, Search, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Treatment = () => {
  const { addActivity } = useAuth();
  const [diseaseQuery, setDiseaseQuery] = useState('');
  const [aiTreatment, setAiTreatment] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!diseaseQuery.trim()) return;
    
    setLoading(true);
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/treatment', { disease: diseaseQuery });
      setAiTreatment(res.data.response);
      addActivity('treatment', 'Generated Treatment Plan', `Queried AI for: ${diseaseQuery}`);
    } catch (error) {
      setAiTreatment("Error generating treatment plan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Crop Treatment & Recommendations</h1>
        <p className="text-zinc-400">Curated databases and AI-generated remedies for plant health.</p>
      </div>

      <div className="glass-card p-6 border-neon-green/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 blur-[50px] rounded-full pointer-events-none"></div>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Zap className="text-neon-green" size={24} />
          AI Custom Treatment Generator
        </h2>
        
        <form onSubmit={handleSearch} className="flex gap-4 mb-6 relative z-10">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-zinc-500" />
            </div>
            <input
              type="text"
              value={diseaseQuery}
              onChange={(e) => setDiseaseQuery(e.target.value)}
              placeholder="Enter disease name (e.g. Apple Scab, Powdery Mildew)..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-neon-green/50 focus:ring-1 focus:ring-neon-green/50 transition-all"
            />
          </div>
          <button 
            type="submit"
            disabled={loading || !diseaseQuery.trim()}
            className="button-gradient px-6 rounded-xl font-medium disabled:opacity-50"
          >
            {loading ? 'Generating...' : 'Generate Plan'}
          </button>
        </form>

        {aiTreatment && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6 relative z-10"
          >
            <h3 className="font-bold text-neon-green mb-3">Custom AI Protocol for {diseaseQuery}:</h3>
            <div className="text-zinc-300 text-sm whitespace-pre-wrap leading-relaxed">
              {aiTreatment}
            </div>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Organic Treatments */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 border-green-500/20"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-green-500/10 rounded-xl text-green-400">
              <LeafyGreen size={24} />
            </div>
            <h2 className="text-xl font-bold text-white">Organic Care</h2>
          </div>
          <ul className="space-y-4">
            {[
              { title: 'Neem Oil Spray', desc: 'Effective against aphids, mites, and powdery mildew.' },
              { title: 'Compost Tea', desc: 'Boosts soil biology and plant immune system.' },
              { title: 'Baking Soda Solution', desc: 'Controls early-stage fungal outbreaks on leaves.' }
            ].map((item, i) => (
              <li key={i} className="p-4 bg-white/5 rounded-xl border border-white/5">
                <h4 className="font-bold text-green-400 text-sm mb-1">{item.title}</h4>
                <p className="text-sm text-zinc-400">{item.desc}</p>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Chemical Treatments */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 border-blue-500/20"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
              <Shield size={24} />
            </div>
            <h2 className="text-xl font-bold text-white">Chemical Control</h2>
          </div>
          <ul className="space-y-4">
            {[
              { title: 'Copper Fungicides', desc: 'Prevents bacterial blights and fungal spores from germinating.' },
              { title: 'Systemic Insecticides', desc: 'For severe pest infestations (use with caution).' },
              { title: 'Chlorothalonil', desc: 'Broad-spectrum protection for severe blights.' }
            ].map((item, i) => (
              <li key={i} className="p-4 bg-white/5 rounded-xl border border-white/5">
                <h4 className="font-bold text-blue-400 text-sm mb-1">{item.title}</h4>
                <p className="text-sm text-zinc-400">{item.desc}</p>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Fertilizers */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 border-yellow-500/20"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-yellow-500/10 rounded-xl text-yellow-400">
              <Droplets size={24} />
            </div>
            <h2 className="text-xl font-bold text-white">Fertilizer Guide</h2>
          </div>
          <ul className="space-y-4">
            {[
              { title: 'Nitrogen (N)', desc: 'Promotes leaf growth. Good for early vegetative stage.' },
              { title: 'Phosphorus (P)', desc: 'Crucial for root development and blooming.' },
              { title: 'Potassium (K)', desc: 'Overall plant health and disease resistance.' }
            ].map((item, i) => (
              <li key={i} className="p-4 bg-white/5 rounded-xl border border-white/5">
                <h4 className="font-bold text-yellow-400 text-sm mb-1">{item.title}</h4>
                <p className="text-sm text-zinc-400">{item.desc}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="glass-card p-8 border-neon-green/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 blur-[50px] rounded-full pointer-events-none"></div>
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <CheckCircle2 className="text-neon-green" size={24} />
          AI Best Practices for Prevention
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-zinc-300">
                <div className="h-2 w-2 rounded-full bg-neon-green" /> Crop Rotation every 2 seasons
              </li>
              <li className="flex items-center gap-2 text-zinc-300">
                <div className="h-2 w-2 rounded-full bg-neon-green" /> Drip irrigation instead of overhead
              </li>
              <li className="flex items-center gap-2 text-zinc-300">
                <div className="h-2 w-2 rounded-full bg-neon-green" /> Remove and burn diseased plant debris
              </li>
            </ul>
          </div>
          <div>
             <ul className="space-y-3">
              <li className="flex items-center gap-2 text-zinc-300">
                <div className="h-2 w-2 rounded-full bg-neon-green" /> Plant disease-resistant varieties
              </li>
              <li className="flex items-center gap-2 text-zinc-300">
                <div className="h-2 w-2 rounded-full bg-neon-green" /> Maintain proper plant spacing for airflow
              </li>
              <li className="flex items-center gap-2 text-zinc-300">
                <div className="h-2 w-2 rounded-full bg-neon-green" /> Regular monitoring of underside of leaves
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Treatment;
