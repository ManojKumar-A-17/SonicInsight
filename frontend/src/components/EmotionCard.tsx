import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface EmotionCardProps {
  emotion: string;
  confidence: number;
  soundType?: string;
}

const emotionColors: Record<string, string> = {
  Happy: 'from-neon-green/20 to-neon-green/5 border-neon-green/40',
  Sad: 'from-neon-blue/20 to-neon-blue/5 border-neon-blue/40',
  Angry: 'from-destructive/20 to-destructive/5 border-destructive/40',
  Neutral: 'from-muted/40 to-muted/10 border-muted-foreground/30',
  Fearful: 'from-neon-purple/20 to-neon-purple/5 border-neon-purple/40',
  Surprised: 'from-neon-orange/20 to-neon-orange/5 border-neon-orange/40',
  Disgusted: 'from-neon-pink/20 to-neon-pink/5 border-neon-pink/40',
};

const emotionEmojis: Record<string, string> = {
  Happy: '😊', Sad: '😢', Angry: '😡', Neutral: '😐',
  Fearful: '😨', Surprised: '😲', Disgusted: '🤢',
};

const EmotionCard = ({ emotion, confidence, soundType }: EmotionCardProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    className={cn(
      'glass rounded-xl p-6 bg-gradient-to-br card-hover-glow text-center',
      emotionColors[emotion] || emotionColors.Neutral
    )}
  >
    <div className="text-5xl mb-3">{emotionEmojis[emotion] || '🎵'}</div>
    <h3 className="text-xl font-bold text-foreground mb-1">{emotion}</h3>
    <div className="text-3xl font-bold gradient-text mb-2">{confidence}%</div>
    <p className="text-xs text-muted-foreground">Confidence Score</p>
    {soundType && (
      <div className="mt-3 inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
        {soundType}
      </div>
    )}
  </motion.div>
);

export default EmotionCard;
