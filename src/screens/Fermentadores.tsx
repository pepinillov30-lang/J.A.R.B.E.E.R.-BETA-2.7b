import { motion } from 'framer-motion';
import { Thermometer, Droplets, FlaskConical, Clock, Cpu, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { ScreenHeader } from '../components/ScreenHeader';
import { GlassCard } from '../components/GlassCard';
import { BATCHES } from '../data/mockData';

const FERMENTADORES = [
  { id: 'F-01', batch: BATCHES[0]?.batch ?? '26-017', recipe: BATCHES[0]?.recipe ?? 'Golden Ale', temp: 20.5, plato: 9.2, ph: 5.25, progress: 68, timeLeft: '4d 12h', status: 'activo' },
  { id: 'F-02', batch: BATCHES[1]?.batch ?? '26-018', recipe: BATCHES[1]?.recipe ?? 'IPA', temp: 18.0, plato: 12.5, ph: 5.18, progress: 42, timeLeft: '6d 04h', status: 'activo' },
  { id: 'F-03', batch: '—', recipe: 'Vacío', temp: 0, plato: 0, ph: 0, progress: 0, timeLeft: '—', status: 'vacio' },
  { id: 'F-04', batch: '26-019', recipe: 'Stout', temp: 22.0, plato: 14.8, ph: 5.30, progress: 85, timeLeft: '2d 08h', status: 'activo' },
  { id: 'F-05', batch: '—', recipe: 'Vacío', temp: 0, plato: 0, ph: 0, progress: 0, timeLeft: '—', status: 'vacio' },
  { id: 'F-06', batch: '26-020', recipe: 'Lager', temp: 12.0, plato: 11.2, ph: 5.22, progress: 15, timeLeft: '12d 00h', status: 'activo' },
];

export function Fermentadores() {
  return (
    <div className="flex min-h-full flex-col pb-32">
      <ScreenHeader title="Fermentadores" subtitle="6 fermentadores · 4 activos · 2 vacíos" />
      <div className="grid grid-cols-1 gap-3 px-4 sm:grid-cols-2">
        {FERMENTADORES.map((f, i) => (
          <FermentadorCard key={f.id} f={f} delay={0.06 + i * 0.05} />
        ))}
      </div>
    </div>
  );
}

function FermentadorCard({ f, delay }: { f: typeof FERMENTADORES[0]; delay: number }) {
  const vacio = f.status === 'vacio';
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, ease: [0.22, 1, 0.36, 1] }}>
      <GlassCard className="p-4" corners delay={delay}>
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl font-display text-xs font-bold"
              style={{
                background: vacio ? 'rgba(74,96,112,0.08)' : 'rgba(255,170,0,0.08)',
                border: vacio ? '1px solid rgba(74,96,112,0.15)' : '1px solid rgba(255,170,0,0.22)',
                color: vacio ? 'rgba(74,96,112,0.6)' : '#FFAA00',
              }}
            >{f.id}</div>
            <div>
              <p className="font-display text-sm font-bold text-white">{f.recipe}</p>
              <p className="font-mono text-[10px]" style={{ color: 'rgba(74,96,112,0.7)' }}>{vacio ? 'Sin lote' : `Lote ${f.batch}`}</p>
            </div>
          </div>
          {vacio
            ? <CheckCircle2 size={16} style={{ color: 'rgba(74,96,112,0.4)' }} />
            : <span className="flex items-center gap-1.5 rounded-lg px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider"
                style={{ background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.18)', color: '#34d399' }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#34d399', animation: 'live-pulse 2s ease-in-out infinite' }} />Activo
              </span>}
        </div>

        {!vacio && (
          <>
            <div className="grid grid-cols-3 gap-2">
              <Metric icon={<Thermometer size={11} />} label="Temp" value={`${f.temp}°C`} accent="amber" />
              <Metric icon={<Droplets size={11} />} label="°Plato" value={`${f.plato}°P`} accent="gold" highlight />
              <Metric icon={<FlaskConical size={11} />} label="pH" value={f.ph.toFixed(2)} accent="cyan" />
            </div>

            <div className="mt-3">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-wider" style={{ color: 'rgba(74,96,112,0.6)' }}>Fermentación</span>
                <span className="font-mono text-[10px] font-bold" style={{ color: '#FFAA00' }}>{f.progress}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <motion.div className="h-full rounded-full"
                  style={{ background: 'linear-gradient(90deg,#FFAA00,#FA6A00)' }}
                  initial={{ width: 0 }} animate={{ width: `${f.progress}%` }}
                  transition={{ duration: 1.2, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <Clock size={11} style={{ color: 'rgba(74,96,112,0.6)' }} />
                <span className="font-mono text-[10px]" style={{ color: 'rgba(74,96,112,0.75)' }}>{f.timeLeft}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Cpu size={11} style={{ color: 'rgba(0,225,255,0.5)' }} />
                <span className="font-mono text-[10px]" style={{ color: 'rgba(0,225,255,0.6)' }}>IA: estable</span>
              </div>
            </div>
          </>
        )}
      </GlassCard>
    </motion.div>
  );
}

function Metric({ icon, label, value, accent, highlight }: {
  icon: React.ReactNode; label: string; value: string; accent: string; highlight?: boolean;
}) {
  const colors: Record<string, string> = {
    amber: '#FFAA00',
    gold: '#FFD060',
    cyan: '#00e1ff',
  };
  const c = colors[accent] ?? '#FFAA00';
  return (
    <div className="rounded-xl p-2.5 text-center"
      style={{
        background: highlight ? 'rgba(255,208,96,0.08)' : 'rgba(255,255,255,0.025)',
        border: highlight ? `1px solid rgba(255,208,96,0.25)` : '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="mb-0.5 flex items-center justify-center gap-1">
        <span style={{ color: c, opacity: 0.6 }}>{icon}</span>
        <span className="font-mono text-[8px] uppercase tracking-wider" style={{ color: 'rgba(74,96,112,0.6)' }}>{label}</span>
      </div>
      <p className="font-display text-base font-bold" style={{ color: c, textShadow: highlight ? `0 0 8px rgba(255,208,96,0.4)` : 'none' }}>{value}</p>
    </div>
  );
}
