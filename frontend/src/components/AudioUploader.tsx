import { useCallback, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCloudUpload, HiOutlineMusicNote } from 'react-icons/hi';

interface AudioUploaderProps {
  onFileSelect: (file: File) => void;
}

const AudioUploader = ({ onFileSelect }: AudioUploaderProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && (file.type.includes('audio') || file.name.endsWith('.wav') || file.name.endsWith('.mp3'))) {
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`glass rounded-xl p-10 border-2 border-dashed cursor-pointer transition-all duration-300 text-center ${
        isDragging ? 'border-primary bg-primary/10 neon-glow' : 'border-border/50 hover:border-primary/50'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".wav,.mp3,audio/*"
        onChange={handleChange}
        className="hidden"
      />
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
          {isDragging ? (
            <HiOutlineMusicNote className="w-8 h-8 text-primary animate-float" />
          ) : (
            <HiOutlineCloudUpload className="w-8 h-8 text-primary" />
          )}
        </div>
        <div>
          <p className="text-foreground font-semibold">
            {isDragging ? 'Drop your audio file here' : 'Drag & drop audio file'}
          </p>
          <p className="text-muted-foreground text-sm mt-1">or click to browse • .wav, .mp3</p>
        </div>
      </div>
    </motion.div>
  );
};

export default AudioUploader;
