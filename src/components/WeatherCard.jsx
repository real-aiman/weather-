import WeatherIcon from './WeatherIcon';
import { audioController } from '../utils/audioEngine';

const WeatherCard = ({ data, dataSource, soundEnabled, setSoundEnabled }) => {
  return (
    <section className="lg:col-span-4 flex flex-col gap-6">
      {/* Primary card */}
      <div className="glass-cyber rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[400px] glass-neon-border">
        <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/10 blur-3xl pointer-events-none rounded-full" />

        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-black tracking-wide flex flex-wrap items-center gap-2 text-white">
              {data.name}
              <span className="text-[11px] bg-emerald-500/30 text-emerald-200 px-2 py-0.5 rounded font-mono uppercase tracking-wider">
                {data.country}
              </span>
            </h2>
            <p className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold mt-1">
              Satellite Navigation Node
            </p>
          </div>
          <WeatherIcon condition={data.condition} sizeClass="w-14 h-14" />
        </div>

        <div className="my-6">
          <div className="flex items-start">
            <span className="text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400 select-none">
              {data.temp}
            </span>
            <span className="text-4xl font-extrabold text-emerald-400 mt-2">°C</span>
          </div>
          <p className="text-lg capitalize text-slate-200 font-semibold mt-1 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
            {data.description}
          </p>
        </div>

        <div className="border-t border-white/5 pt-4 grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-slate-500">Feels Like</p>
            <p className="text-lg font-bold text-white">{data.feelsLike}°C</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Local Sunset</p>
            <p className="text-lg font-bold text-white">{data.sunset}</p>
          </div>
        </div>

        <div className="mt-4 text-[9px] text-emerald-300 font-mono tracking-wider">
          {dataSource}
        </div>
      </div>

      {/* Sound toggle card */}
      <div className="glass-cyber rounded-2xl p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="p-2 bg-purple-500/20 text-purple-300 rounded-lg">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9" />
            </svg>
          </span>
          <div>
            <h4 className="text-xs text-slate-400 font-semibold">Climate Soundscapes</h4>
            <p className="text-[10px] text-slate-500">Real-time procedural acoustics</p>
          </div>
        </div>
        <button
          onClick={() => { audioController.start(); setSoundEnabled(v => !v); }}
          className={`px-3 py-1 text-[10px] font-bold rounded-lg border transition-all ${soundEnabled
            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
            : 'bg-zinc-900 text-slate-500 border-zinc-800 hover:text-white'}`}
        >
          {soundEnabled ? 'LIVE PLAYING' : 'MUTED'}
        </button>
      </div>
    </section>
  );
};

export default WeatherCard;