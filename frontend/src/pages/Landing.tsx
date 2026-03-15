import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HiOutlineMicrophone, HiOutlineChartBar, HiOutlineStatusOnline, HiOutlineLightningBolt, HiOutlineArrowRight, HiOutlinePlay } from 'react-icons/hi';
import bgPulse from '@/assets/bg-pulse.png';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const features = [
  { icon: HiOutlineMicrophone, title: 'Emotion Detection', desc: 'Detect emotions from speech and audio using advanced deep learning models.' },
  { icon: HiOutlineChartBar, title: 'Audio Analytics', desc: 'Visualize waveforms, spectrograms, MFCCs, and audio feature distributions.' },
  { icon: HiOutlineStatusOnline, title: 'Live Microphone', desc: 'Real-time emotion detection from your microphone with instant predictions.' },
  { icon: HiOutlineLightningBolt, title: 'AI Transfer Learning', desc: 'Powered by state-of-the-art transfer learning models for accurate results.' },
];

const steps = [
  { num: '01', title: 'Upload Audio', desc: 'Drag and drop or record audio directly from your microphone.' },
  { num: '02', title: 'AI Analysis', desc: 'Our model processes the audio extracting features and patterns.' },
  { num: '03', title: 'Get Results', desc: 'Receive emotion predictions, confidence scores, and detailed analytics.' },
];

const Landing = () => (
  <div className="min-h-screen bg-background overflow-hidden relative">
    {/* Theme-adaptive background */}
    <div className="fixed inset-0 z-0 pointer-events-none">
      <img src={bgPulse} alt="" className="absolute inset-0 w-full h-full object-cover opacity-[0.06] theme-bg-img" />
      <div className="absolute inset-0 bg-background/70" />
    </div>
    {/* Nav */}
    <nav className="fixed top-0 w-full z-50 glass-strong border-b border-border/30">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <HiOutlineMicrophone className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg gradient-text">SonicInsight AI</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            Login
          </Link>
          <Link to="/signup" className="px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium">
            Get Started
          </Link>
        </div>
      </div>
    </nav>

    {/* Hero */}
    <section className="relative pt-32 pb-20 px-6">
      {/* BG Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/3 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
          <span className="inline-block px-4 py-1.5 rounded-full glass text-xs font-medium text-primary mb-6">
            🎵 AI-Powered Audio Intelligence
          </span>
        </motion.div>
        <motion.h1
          initial="hidden" animate="visible" variants={fadeUp} custom={1}
          className="text-5xl md:text-7xl font-black leading-tight mb-6"
        >
          <span className="gradient-text-hero">SonicInsight</span>{' '}
          <span className="text-foreground">AI</span>
        </motion.h1>
        <motion.p
          initial="hidden" animate="visible" variants={fadeUp} custom={2}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Analyze emotions and sounds from audio using AI. Upload files or use your microphone for real-time analysis with stunning visualizations.
        </motion.p>
        <motion.div
          initial="hidden" animate="visible" variants={fadeUp} custom={3}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <Link to="/signup" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all neon-glow">
            Try Demo <HiOutlineArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/login" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-foreground font-semibold hover:bg-muted/50 transition-all">
            <HiOutlinePlay className="w-4 h-4" /> Login
          </Link>
        </motion.div>

        {/* Waveform decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex items-end justify-center gap-1 mt-16 h-12"
        >
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.div
              key={i}
              className="w-1 rounded-full bg-primary/40"
              animate={{ height: [8, 20 + Math.random() * 24, 8] }}
              transition={{ duration: 1 + Math.random(), repeat: Infinity, delay: i * 0.05 }}
            />
          ))}
        </motion.div>
      </div>
    </section>

    {/* Features */}
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Powerful Features</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">Everything you need to analyze audio with AI precision.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i + 1}
              className="glass rounded-xl p-6 card-hover-glow group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:neon-glow transition-all">
                <f.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-foreground font-semibold mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* How It Works */}
    <section className="py-20 px-6 bg-surface/30">
      <div className="max-w-4xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-muted-foreground">Three simple steps to analyze your audio.</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i + 1}
              className="text-center"
            >
              <div className="text-5xl font-black gradient-text mb-4">{s.num}</div>
              <h3 className="text-foreground font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 px-6">
      <motion.div
        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
        className="max-w-3xl mx-auto text-center glass rounded-2xl p-12 neon-glow"
      >
        <h2 className="text-3xl font-bold text-foreground mb-4">Ready to analyze your audio?</h2>
        <p className="text-muted-foreground mb-8">Start using SonicInsight AI today — no setup required.</p>
        <Link to="/signup" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all">
          Get Started Free <HiOutlineArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </section>

    {/* Footer */}
    <footer className="border-t border-border/30 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded gradient-primary flex items-center justify-center">
            <HiOutlineMicrophone className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold gradient-text">SonicInsight AI</span>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 SonicInsight AI. Audio Emotion & Sound Intelligence Analyzer.</p>
      </div>
    </footer>
  </div>
);

export default Landing;
