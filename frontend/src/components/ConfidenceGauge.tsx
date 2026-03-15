import { motion } from 'framer-motion';

interface ConfidenceGaugeProps {
  value: number;
  size?: number;
}

const ConfidenceGauge = ({ value, size = 160 }: ConfidenceGaugeProps) => {
  const radius = (size - 20) / 2;
  const circumference = Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  const color = value >= 80 ? 'hsl(142, 71%, 45%)' : value >= 60 ? 'hsl(25, 95%, 53%)' : 'hsl(0, 84%, 60%)';

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
        {/* Background arc */}
        <path
          d={`M 10 ${size / 2 + 10} A ${radius} ${radius} 0 0 1 ${size - 10} ${size / 2 + 10}`}
          fill="none"
          stroke="hsl(var(--border))"
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Value arc */}
        <motion.path
          d={`M 10 ${size / 2 + 10} A ${radius} ${radius} 0 0 1 ${size - 10} ${size / 2 + 10}`}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
        <text
          x={size / 2}
          y={size / 2}
          textAnchor="middle"
          className="fill-foreground text-2xl font-bold"
          style={{ fontSize: size / 6 }}
        >
          {value}%
        </text>
        <text
          x={size / 2}
          y={size / 2 + size / 10}
          textAnchor="middle"
          className="fill-muted-foreground"
          style={{ fontSize: size / 14 }}
        >
          Confidence
        </text>
      </svg>
    </div>
  );
};

export default ConfidenceGauge;
