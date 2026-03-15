import { useEffect, useRef } from 'react';
import WaveSurfer from 'wavesurfer.js';

interface WaveformViewerProps {
  audioUrl: string;
}

const WaveformViewer = ({ audioUrl }: WaveformViewerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wavesurferRef = useRef<WaveSurfer | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const isLight = document.documentElement.classList.contains('light');
    wavesurferRef.current = WaveSurfer.create({
      container: containerRef.current,
      waveColor: isLight ? 'hsl(174, 60%, 38%)' : 'hsl(0, 72%, 51%)',
      progressColor: isLight ? 'hsl(160, 50%, 42%)' : 'hsl(340, 82%, 52%)',
      cursorColor: isLight ? 'hsl(195, 60%, 50%)' : 'hsl(0, 72%, 40%)',
      barWidth: 2,
      barGap: 1,
      barRadius: 3,
      height: 100,
      normalize: true,
      backend: 'WebAudio',
    });

    wavesurferRef.current.load(audioUrl);

    return () => {
      wavesurferRef.current?.destroy();
    };
  }, [audioUrl]);

  const togglePlay = () => {
    wavesurferRef.current?.playPause();
  };

  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-foreground">Waveform</h3>
        <button
          onClick={togglePlay}
          className="px-3 py-1 text-xs rounded-lg bg-primary/20 text-primary hover:bg-primary/30 transition-colors font-medium"
        >
          Play / Pause
        </button>
      </div>
      <div ref={containerRef} className="w-full" />
    </div>
  );
};

export default WaveformViewer;
