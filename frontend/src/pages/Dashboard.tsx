import { motion } from 'framer-motion';
import { HiOutlineMusicNote, HiOutlineEmojiHappy, HiOutlineTrendingUp, HiOutlineClock } from 'react-icons/hi';
import StatCard from '../components/StatCard';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const emotionData = {
  labels: ['Happy', 'Sad', 'Angry', 'Neutral', 'Fearful', 'Surprised'],
  datasets: [{
    data: [28, 15, 12, 25, 10, 10],
    backgroundColor: [
      'hsl(142, 71%, 45%)',
      'hsl(217, 91%, 60%)',
      'hsl(0, 84%, 60%)',
      'hsl(215, 20%, 65%)',
      'hsl(263, 70%, 58%)',
      'hsl(25, 95%, 53%)',
    ],
    borderWidth: 0,
  }],
};

const activityData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    label: 'Analyses',
    data: [5, 8, 3, 12, 7, 2, 9],
    backgroundColor: 'hsl(0, 72%, 51%, 0.6)',
    borderColor: 'hsl(0, 72%, 51%)',
    borderWidth: 1,
    borderRadius: 6,
  }],
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { labels: { color: 'hsl(215, 20%, 65%)' } } },
  scales: {
    x: { ticks: { color: 'hsl(215, 20%, 65%)' }, grid: { color: 'hsl(217, 33%, 25%, 0.3)' } },
    y: { ticks: { color: 'hsl(215, 20%, 65%)' }, grid: { color: 'hsl(217, 33%, 25%, 0.3)' } },
  },
};

const recentUploads = [
  { name: 'audio_meeting_01.wav', emotion: 'Happy', confidence: 91, time: '2 min ago' },
  { name: 'podcast_clip.mp3', emotion: 'Neutral', confidence: 78, time: '15 min ago' },
  { name: 'voice_note.wav', emotion: 'Sad', confidence: 85, time: '1 hr ago' },
  { name: 'music_sample.mp3', emotion: 'Surprised', confidence: 72, time: '3 hr ago' },
];

const Dashboard = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
    <div>
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
      <p className="text-muted-foreground text-sm">Overview of your audio analysis activity</p>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard icon={<HiOutlineMusicNote className="w-5 h-5" />} label="Total Analyzed" value={47} sub="+5 today" color="purple" />
      <StatCard icon={<HiOutlineEmojiHappy className="w-5 h-5" />} label="Most Detected" value="Happy" sub="28% of total" color="green" />
      <StatCard icon={<HiOutlineTrendingUp className="w-5 h-5" />} label="Avg Confidence" value="84%" sub="↑ 3% this week" color="blue" />
      <StatCard icon={<HiOutlineClock className="w-5 h-5" />} label="Recent Uploads" value={4} sub="Last 24 hours" color="pink" />
    </div>

    {/* Charts */}
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="glass rounded-xl p-6 card-hover-glow">
        <h3 className="text-foreground font-semibold mb-4">Emotion Distribution</h3>
        <div className="h-64 flex items-center justify-center">
          <Doughnut data={emotionData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: 'hsl(215, 20%, 65%)', padding: 16 } } } }} />
        </div>
      </div>
      <div className="glass rounded-xl p-6 card-hover-glow">
        <h3 className="text-foreground font-semibold mb-4">Analysis Activity</h3>
        <div className="h-64">
          <Bar data={activityData} options={chartOptions} />
        </div>
      </div>
    </div>

    {/* Recent */}
    <div className="glass rounded-xl p-6 card-hover-glow">
      <h3 className="text-foreground font-semibold mb-4">Recent Uploads</h3>
      <div className="space-y-3">
        {recentUploads.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <HiOutlineMusicNote className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.time}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">{item.emotion}</p>
              <p className="text-xs text-muted-foreground">{item.confidence}%</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </motion.div>
);

export default Dashboard;
