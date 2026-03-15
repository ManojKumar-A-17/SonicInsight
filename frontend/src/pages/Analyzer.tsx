import { useState } from 'react';
import { motion } from 'framer-motion';
import AudioUploader from '../components/AudioUploader';
import WaveformViewer from '../components/WaveformViewer';
import EmotionCard from '../components/EmotionCard';
import ConfidenceGauge from '../components/ConfidenceGauge';
import { uploadAudio, type PredictionResult } from '../services/api';
import { generatePDFReport } from '../utils/pdfGenerator';
import { HiOutlineDocumentDownload } from 'react-icons/hi';

const Analyzer = () => {
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileSelect = async (file: File) => {
    setAudioFile(file);
    setAudioUrl(URL.createObjectURL(file));
    setPrediction(null);
    setLoading(true);
    try {
      const result = await uploadAudio(file);
      setPrediction(result);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    if (prediction && audioFile) {
      generatePDFReport(audioFile.name, prediction);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Audio Analyzer</h1>
          <p className="text-muted-foreground text-sm">Upload audio to analyze emotions and features</p>
        </div>
        {prediction && (
          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-all"
          >
            <HiOutlineDocumentDownload className="w-4 h-4" /> Download PDF Report
          </button>
        )}
      </div>

      <AudioUploader onFileSelect={handleFileSelect} />

      {audioFile && (
        <div className="glass rounded-xl p-4">
          <h3 className="text-sm font-semibold text-foreground mb-2">Audio Info</h3>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <span>📁 {audioFile.name}</span>
            <span>📦 {(audioFile.size / 1024).toFixed(1)} KB</span>
            <span>🎵 {audioFile.type || 'audio'}</span>
          </div>
        </div>
      )}

      {audioUrl && <WaveformViewer audioUrl={audioUrl} />}

      {loading && (
        <div className="glass rounded-xl p-8 text-center">
          <div className="flex items-end justify-center gap-1 mb-4 h-8">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1 rounded-full bg-primary"
                animate={{ height: [4, 16 + Math.random() * 16, 4] }}
                transition={{ duration: 0.6 + Math.random() * 0.4, repeat: Infinity, delay: i * 0.05 }}
              />
            ))}
          </div>
          <p className="text-muted-foreground text-sm">Analyzing audio with AI...</p>
        </div>
      )}

      {prediction && (
        <>
          <div className="grid lg:grid-cols-3 gap-6">
            <EmotionCard emotion={prediction.emotion} confidence={prediction.confidence} soundType={prediction.soundType} />
            <div className="glass rounded-xl p-6 flex items-center justify-center card-hover-glow">
              <ConfidenceGauge value={prediction.confidence} />
            </div>
            <div className="glass rounded-xl p-6 card-hover-glow">
              <h3 className="text-foreground font-semibold mb-4">Sound Classification</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Type</span>
                  <span className="text-foreground font-medium">{prediction.soundType}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Emotion</span>
                  <span className="text-foreground font-medium">{prediction.emotion}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Confidence</span>
                  <span className="text-foreground font-medium">{prediction.confidence}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Zero Crossing Rate', value: prediction.features.zeroCrossingRate, unit: '' },
              { label: 'Spectral Centroid', value: prediction.features.spectralCentroid, unit: ' Hz' },
              { label: 'RMS Energy', value: prediction.features.rmsEnergy, unit: '' },
              { label: 'Tempo', value: prediction.features.tempo, unit: ' BPM' },
            ].map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-4 card-hover-glow"
              >
                <p className="text-xs text-muted-foreground mb-1">{f.label}</p>
                <p className="text-lg font-bold text-foreground">{f.value}{f.unit}</p>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </motion.div>
  );
};

export default Analyzer;
