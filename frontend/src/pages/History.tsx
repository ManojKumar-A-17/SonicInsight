import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getHistory, type HistoryItem } from '../services/api';
import { generatePDFReport } from '../utils/pdfGenerator';
import { HiOutlineEye, HiOutlineDocumentDownload } from 'react-icons/hi';

const History = () => {
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<HistoryItem | null>(null);

  useEffect(() => {
    getHistory()
      .then(data => { setHistoryItems(Array.isArray(data) ? data : []); })
      .catch(() => { setHistoryItems([]); })
      .finally(() => { setLoading(false); });
  }, []);

  const handlePDF = (item: HistoryItem) => {
    generatePDFReport(item.audioName, {
      emotion: item.emotion,
      confidence: item.confidence,
      soundType: item.soundType,
      features: item.features,
    }, item.duration);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">History</h1>
        <p className="text-muted-foreground text-sm">All previous audio analyses</p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="glass rounded-xl p-4 animate-pulse">
              <div className="h-4 bg-muted/50 rounded w-1/3 mb-2" />
              <div className="h-3 bg-muted/30 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="glass rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-4 text-muted-foreground font-medium">Audio Name</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">Date</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">Emotion</th>
                  <th className="text-left p-4 text-muted-foreground font-medium">Confidence</th>
                  <th className="text-right p-4 text-muted-foreground font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(historyItems || []).map((item, i) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-border/30 hover:bg-muted/30 transition-colors"
                  >
                    <td className="p-4 text-foreground font-medium">{item.audioName}</td>
                    <td className="p-4 text-muted-foreground">{new Date(item.date).toLocaleDateString()}</td>
                    <td className="p-4">
                      <span className="px-2 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                        {item.emotion}
                      </span>
                    </td>
                    <td className="p-4 text-foreground">{item.confidence}%</td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelected(item)}
                          className="p-2 rounded-lg hover:bg-primary/20 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <HiOutlineEye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handlePDF(item)}
                          className="p-2 rounded-lg hover:bg-primary/20 text-muted-foreground hover:text-primary transition-colors"
                        >
                          <HiOutlineDocumentDownload className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            onClick={e => e.stopPropagation()}
            className="glass-strong rounded-2xl p-6 max-w-md w-full"
          >
            <h3 className="text-lg font-bold text-foreground mb-4">{selected.audioName}</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Emotion</span><span className="text-foreground font-medium">{selected.emotion}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Confidence</span><span className="text-foreground font-medium">{selected.confidence}%</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Sound Type</span><span className="text-foreground font-medium">{selected.soundType}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Duration</span><span className="text-foreground font-medium">{selected.duration}s</span></div>
              <hr className="border-border/50" />
              <div className="flex justify-between"><span className="text-muted-foreground">Zero Crossing Rate</span><span className="text-foreground">{selected.features.zeroCrossingRate}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Spectral Centroid</span><span className="text-foreground">{selected.features.spectralCentroid} Hz</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">RMS Energy</span><span className="text-foreground">{selected.features.rmsEnergy}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Tempo</span><span className="text-foreground">{selected.features.tempo} BPM</span></div>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="mt-6 w-full py-2 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all text-sm"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default History;
