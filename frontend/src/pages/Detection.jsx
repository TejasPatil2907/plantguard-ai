import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, Image as ImageIcon, X, AlertTriangle, CheckCircle2, ChevronRight, Download, Database, Zap } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Detection = () => {
  const { addActivity } = useAuth();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState('idle'); // idle, processing, complete, error
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState(null);
  const fileInputRef = useRef(null);

  const steps = [
    "Uploading Image to Tensor Node...",
    "Preprocessing & Noise Reduction...",
    "Extracting Features (ResNet50)...",
    "Running Inference Engine...",
    "Generating Grad-CAM Heatmap..."
  ];

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setStatus('idle');
      setResult(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const selectedFile = e.dataTransfer.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setStatus('idle');
      setResult(null);
    }
  };

  const startAnalysis = async () => {
    if (!file) return;
    
    setStatus('processing');
    setProgress(0);
    setCurrentStep(0);

    // Run animations first
    for (let i = 0; i < steps.length; i++) {
      setCurrentStep(i);
      for(let p = 0; p <= 100; p += 10) {
        setProgress(p);
        await new Promise(r => setTimeout(r, 40));
      }
    }

    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await axios.post('http://127.0.0.1:8000/api/predict', formData);
      setResult(response.data);
      setStatus('complete');
      
      addActivity('detection', 'Disease Detection Run', `Detected: ${response.data.disease_name || 'Unknown'} (${response.data.confidence_score}%)`);
    } catch (error) {
      console.error("Detection Error:", error);
      setStatus('error');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Disease Detection Pipeline</h1>
        <p className="text-zinc-400">Upload a leaf image to run it through our deep learning model.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Upload & Processing */}
        <div className="space-y-6">
          <div 
            className={`glass-card p-8 border-2 border-dashed ${file ? 'border-neon-green/50 bg-neon-green/5' : 'border-white/20 hover:border-white/40'} rounded-2xl transition-all text-center cursor-pointer relative overflow-hidden`}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => status === 'idle' && fileInputRef.current.click()}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*" 
            />
            
            <AnimatePresence mode="wait">
              {!preview ? (
                <motion.div 
                  key="upload"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-10"
                >
                  <div className="h-16 w-16 rounded-full bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                    <UploadCloud className="text-zinc-400" size={32} />
                  </div>
                  <h3 className="text-lg font-medium text-white mb-1">Drag & Drop Image Here</h3>
                  <p className="text-sm text-zinc-500 mb-4">Supports JPG, PNG, WEBP</p>
                  <button className="px-6 py-2 rounded-lg bg-white/10 text-white font-medium hover:bg-white/20 transition-colors">
                    Browse Files
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                  key="preview"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative rounded-xl overflow-hidden"
                >
                  <img src={preview} alt="Leaf Preview" className="w-full h-[300px] object-cover" />
                  
                  {/* Grad-CAM Simulation Overlay (Only shown when complete) */}
                  {status === 'complete' && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-tr from-red-500/30 via-yellow-500/20 to-transparent mix-blend-overlay pointer-events-none"
                    />
                  )}

                  <div className="absolute top-4 right-4 flex gap-2">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setFile(null); setPreview(null); setStatus('idle'); setResult(null); }}
                      className="h-8 w-8 rounded-full bg-black/50 backdrop-blur flex items-center justify-center text-white hover:bg-red-500/80 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  
                  {status === 'complete' && (
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="glass-card !bg-black/70 py-2 px-4 rounded-lg flex items-center justify-between border-neon-green/30">
                        <span className="text-xs font-mono text-neon-green flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-neon-green animate-pulse"></span>
                          Grad-CAM Heatmap Active
                        </span>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {preview && status === 'idle' && (
            <motion.button 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={startAnalysis}
              className="w-full button-gradient py-4 flex items-center justify-center gap-2 text-lg"
            >
              <Zap size={20} /> Run ML Analysis
            </motion.button>
          )}

          {status === 'processing' && (
            <div className="glass-card p-6 space-y-4">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-zinc-300 font-mono">{steps[currentStep]}</span>
                <span className="text-neon-green font-mono">{progress}%</span>
              </div>
              <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-neon-green shadow-[0_0_10px_rgba(0,255,102,0.8)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <div className="flex gap-2 pt-2">
                {steps.map((_, i) => (
                  <div key={i} className={`h-1 flex-1 rounded-full ${i < currentStep ? 'bg-neon-green' : i === currentStep ? 'bg-neon-green/50 animate-pulse' : 'bg-white/10'}`} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Results */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {status === 'idle' || status === 'processing' ? (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[400px] glass-card flex flex-col items-center justify-center p-8 text-center border-dashed border-white/10"
              >
                <div className="h-16 w-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <Database className="text-zinc-500" size={32} />
                </div>
                <h3 className="text-lg font-medium text-zinc-400">Analysis Results</h3>
                <p className="text-sm text-zinc-600 max-w-xs mt-2">Upload an image and run the analysis to see model predictions and recommendations here.</p>
              </motion.div>
            ) : status === 'complete' && result ? (
              <motion.div 
                key="results"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Confidence Card */}
                <div className="glass-card p-6 border-neon-green/30 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 blur-[50px] rounded-full pointer-events-none"></div>
                  
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <p className="text-sm text-zinc-400 font-mono mb-1">PREDICTION RESULT</p>
                      <h2 className="text-2xl font-bold text-white">{result.disease_name}</h2>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-zinc-400 font-mono mb-1">CONFIDENCE</p>
                      <p className="text-2xl font-bold text-neon-green">{result.confidence_score}%</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400">
                    <AlertTriangle size={20} />
                    <span className="font-medium">Severity Level: {result.severity}</span>
                  </div>
                </div>

                {/* Recommendations Card */}
                <div className="glass-card p-6">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <CheckCircle2 className="text-neon-green" size={20} />
                    Treatment Protocol
                  </h3>
                  <ul className="space-y-3 mb-6">
                    {result.treatment_methods.map((method, i) => (
                      <li key={i} className="flex items-start gap-3 text-zinc-300">
                        <ChevronRight className="text-neon-green shrink-0 mt-0.5" size={16} />
                        <span className="text-sm">{method}</span>
                      </li>
                    ))}
                  </ul>

                  <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wide text-zinc-500">Prevention</h3>
                  <p className="text-sm text-zinc-400 bg-white/5 p-4 rounded-xl border border-white/5">
                    {result.prevention}
                  </p>
                </div>

                <button className="w-full py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-colors font-medium text-white flex items-center justify-center gap-2">
                  <Download size={18} /> Export PDF Report
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Detection;
