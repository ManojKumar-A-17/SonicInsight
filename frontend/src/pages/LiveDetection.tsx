import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMicrophone, HiOutlineStop } from 'react-icons/hi';
import { useAudio } from '../hooks/useAudio';
import { sendLiveAudio, type PredictionResult } from '../services/api';
import WaveformViewer from '../components/WaveformViewer';
import EmotionCard from '../components/EmotionCard';
import ConfidenceGauge from '../components/ConfidenceGauge';

const LiveDetection = () => {
  const { isRecording, audioBlob, audioUrl, startRecording, stopRecording } = useAudio();
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleStop = async () => {
    stopRecording();
    // Wait a moment for blob to be ready
    setTimeout(async () => {
      if (audioBlob) {
        setLoading(true);
        try {
          const result = await sendLiveAudio(audioBlob);
          setPrediction(result);
        } finally {
          setLoading(false);
        }
      }
    }, 500);
  };

  // Also analyze when audioBlob changes
  const handleAnalyze = async () => {
    if (!audioBlob) return;
    setLoading(true);
    try {
      const result = await sendLiveAudio(audioBlob);
      setPrediction(result);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Live Microphone Detection</h1>
        <p className="text-muted-foreground text-sm">Record audio from your microphone for real-time analysis</p>
      </div>

      {/* Recording Controls */}
      <div className="glass rounded-xl p-8 text-center card-hover-glow">
        <div className="flex items-center justify-center gap-4 mb-6">
          {!isRecording ? (
            <button
              onClick={startRecording}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all neon-glow"
            >
              <HiOutlineMicrophone className="w-5 h-5" /> Start Recording
            </button>
          ) : (
            <button
              onClick={handleStop}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-destructive text-destructive-foreground font-semibold hover:bg-destructive/90 transition-all"
            >
              <HiOutlineStop className="w-5 h-5" /> Stop Recording
            </button>
          )}
        </div>

        {isRecording && (
          <div className="flex items-center justify-center gap-2">
            <span className="w-3 h-3 rounded-full bg-destructive animate-pulse" />
            <span className="text-sm text-muted-foreground">Recording...</span>
            <div className="flex items-end gap-0.5 h-6 ml-4">
              {Array.from({ length: 16 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 rounded-full bg-primary"
                  animate={{ height: [3, 12 + Math.random() * 12, 3] }}
                  transition={{ duration: 0.4 + Math.random() * 0.3, repeat: Infinity, delay: i * 0.04 }}
                />
              ))}
            </div>
          </div>
        )}

        {audioBlob && !isRecording && !loading && !prediction && (
          <button
            onClick={handleAnalyze}
            className="mt-4 px-6 py-2 rounded-xl bg-secondary text-secondary-foreground font-medium hover:bg-secondary/90 transition-all text-sm"
          >
            Analyze Recording
          </button>
        )}
      </div>

      {audioUrl && !isRecording && <WaveformViewer audioUrl={audioUrl} />}

      {loading && (
        <div className="glass rounded-xl p-8 text-center">
          <div className="flex items-end justify-center gap-1 mb-4 h-8">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1 rounded-full bg-secondary"
                animate={{ height: [4, 16 + Math.random() * 16, 4] }}
                transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.05 }}
              />
            ))}
          </div>
          <p className="text-muted-foreground text-sm">Analyzing recording...</p>
        </div>
      )}

      {prediction && (
        <div className="grid lg:grid-cols-2 gap-6">
          <EmotionCard emotion={prediction.emotion} confidence={prediction.confidence} soundType={prediction.soundType} />
          <div className="glass rounded-xl p-6 flex items-center justify-center card-hover-glow">
            <ConfidenceGauge value={prediction.confidence} size={200} />
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default LiveDetection;
