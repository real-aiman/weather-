import { audioController } from '../utils/audioEngine';

const Header = ({ currentTime, soundEnabled, setSoundEnabled, openWeatherKey, setOpenWeatherKey }) => {
  return (
    <header className="flex flex-col md:flex-row justify-between items-center gap-4 pb-4 border-b border-white/10 glass-cyber p-4 rounded-2xl mb-6 glass-neon-border">
      <div className="flex items-center gap-3">
        <div className="p-3 bg-gradient-to-tr from-[#10b981] to-[#8b5cf6] rounded-xl shadow-lg shadow-emerald-500/20">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4" />
          </svg>
        </div>
        <div>
          <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-200 to-purple-400 tracking-wider">
            NEO WEATHER
          </h1>
          <p className="text-xs text-emerald-300 font-semibold tracking-widest uppercase">Atmospheric 3D Intelligence</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="px-4 py-2 bg-black/50 border border-white/5 rounded-xl font-mono text-emerald-400 text-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          {currentTime}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="password"
            placeholder="Optional OpenWeather Key"
            value={openWeatherKey}
            onChange={(e) => {
              setOpenWeatherKey(e.target.value);
              localStorage.setItem('neoweather_api_key_v2', e.target.value);
            }}
            className="px-3 py-1.5 bg-zinc-900/95 border border-white/5 rounded-lg text-xs w-44 focus:outline-none focus:border-emerald-400 text-slate-300 placeholder:text-slate-600"
          />
          <button
            title="Toggle Ambient Audio"
            onClick={() => { audioController.start(); setSoundEnabled(v => !v); }}
            className={`p-2 rounded-lg transition-all border ${soundEnabled
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 animate-pulse'
              : 'bg-zinc-900/50 border-white/5 text-slate-500 hover:text-white'}`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;