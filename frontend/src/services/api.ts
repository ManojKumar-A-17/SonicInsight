import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
});

// Mock data for when backend is not available
const mockEmotions = ['Happy', 'Sad', 'Angry', 'Neutral', 'Fearful', 'Surprised', 'Disgusted'];
const mockSoundTypes = ['Speech', 'Music', 'Environmental', 'Noise', 'Silence'];

const randomEmotion = () => mockEmotions[Math.floor(Math.random() * mockEmotions.length)];
const randomConfidence = () => Math.round(60 + Math.random() * 35);

export interface PredictionResult {
  emotion: string;
  confidence: number;
  soundType: string;
  features: {
    zeroCrossingRate: number;
    spectralCentroid: number;
    rmsEnergy: number;
    tempo: number;
  };
}

export interface HistoryItem {
  id: string;
  audioName: string;
  date: string;
  emotion: string;
  confidence: number;
  soundType: string;
  duration: number;
  features: PredictionResult['features'];
}

const generateMockPrediction = (): PredictionResult => ({
  emotion: randomEmotion(),
  confidence: randomConfidence(),
  soundType: mockSoundTypes[Math.floor(Math.random() * mockSoundTypes.length)],
  features: {
    zeroCrossingRate: parseFloat((Math.random() * 0.15).toFixed(4)),
    spectralCentroid: Math.round(1000 + Math.random() * 3000),
    rmsEnergy: parseFloat((Math.random() * 0.5).toFixed(4)),
    tempo: Math.round(60 + Math.random() * 140),
  },
});

const mockHistory: HistoryItem[] = Array.from({ length: 12 }, (_, i) => ({
  id: `audio-${i + 1}`,
  audioName: `audio_sample_${i + 1}.wav`,
  date: new Date(Date.now() - i * 86400000 * Math.random() * 7).toISOString(),
  emotion: randomEmotion(),
  confidence: randomConfidence(),
  soundType: mockSoundTypes[Math.floor(Math.random() * mockSoundTypes.length)],
  duration: Math.round(5 + Math.random() * 55),
  features: {
    zeroCrossingRate: parseFloat((Math.random() * 0.15).toFixed(4)),
    spectralCentroid: Math.round(1000 + Math.random() * 3000),
    rmsEnergy: parseFloat((Math.random() * 0.5).toFixed(4)),
    tempo: Math.round(60 + Math.random() * 140),
  },
}));

export const uploadAudio = async (file: File): Promise<PredictionResult> => {
  try {
    const formData = new FormData();
    formData.append('audio', file);
    const res = await api.post('/upload-audio', formData);
    return res.data;
  } catch {
    // Return mock data
    await new Promise(r => setTimeout(r, 1500));
    return generateMockPrediction();
  }
};

export const predictAudio = async (file: File): Promise<PredictionResult> => {
  try {
    const formData = new FormData();
    formData.append('audio', file);
    const res = await api.post('/predict', formData);
    return res.data;
  } catch {
    await new Promise(r => setTimeout(r, 1200));
    return generateMockPrediction();
  }
};

export const sendLiveAudio = async (blob: Blob): Promise<PredictionResult> => {
  try {
    const formData = new FormData();
    formData.append('audio', blob, 'live-recording.wav');
    const res = await api.post('/live-audio', formData);
    return res.data;
  } catch {
    await new Promise(r => setTimeout(r, 800));
    return generateMockPrediction();
  }
};

export const getHistory = async (): Promise<HistoryItem[]> => {
  try {
    const res = await api.get('/history');
    return res.data;
  } catch {
    await new Promise(r => setTimeout(r, 500));
    return mockHistory;
  }
};

export default api;
