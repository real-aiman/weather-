const MetricsGrid = ({ data }) => {
  const uvIndex = Math.max(1, Math.floor(data.temp / 8));

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

      <div className="glass-cyber p-4 rounded-2xl flex flex-col justify-between min-h-[110px] hover:border-emerald-500/35 transition-all">
        <div className="flex justify-between items-start">
          <span className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">Wind Velocity</span>
          <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
        <div>
          <h3 className="text-2xl font-black">{data.windSpeed} <span className="text-xs text-slate-500">km/h</span></h3>
          <p className="text-[10px] text-slate-500 mt-1">Atmospheric draft speed</p>
        </div>
      </div>

      <div className="glass-cyber p-4 rounded-2xl flex flex-col justify-between min-h-[110px] hover:border-emerald-500/35 transition-all">
        <div className="flex justify-between items-start">
          <span className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">Moisture</span>
          <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2C8 8 6 11 6 14a6 6 0 0012 0c0-3-2-6-6-12z" />
          </svg>
        </div>
        <div>
          <h3 className="text-2xl font-black">{data.humidity}%</h3>
          <p className="text-[10px] text-slate-500 mt-1">Relative humidity level</p>
        </div>
      </div>

      <div className="glass-cyber p-4 rounded-2xl flex flex-col justify-between min-h-[110px] hover:border-emerald-500/35 transition-all">
        <div className="flex justify-between items-start">
          <span className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">AQI Level</span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
        </div>
        <div>
          <h3 className="text-2xl font-black">{data.aqi}</h3>
          <p className="text-[10px] text-slate-500 mt-1">Simulated particulate rating</p>
        </div>
      </div>

      <div className="glass-cyber p-4 rounded-2xl flex flex-col justify-between min-h-[110px] hover:border-emerald-500/35 transition-all">
        <div className="flex justify-between items-start">
          <span className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">UV Level</span>
          <svg className="w-5 h-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1" />
          </svg>
        </div>
        <div>
          <h3 className="text-2xl font-black">{uvIndex} <span className="text-xs text-slate-500">index</span></h3>
          <p className="text-[10px] text-slate-500 mt-1">Ultraviolet intensity factor</p>
        </div>
      </div>

    </div>
  );
};

export default MetricsGrid;