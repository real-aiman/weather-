import WeatherIcon from './WeatherIcon';

const HourlyForecast = ({ hourly }) => (
  <div className="glass-cyber p-5 rounded-2xl">
    <h3 className="text-xs uppercase tracking-widest text-emerald-400 font-black mb-4">
      24-Hour Meteorological Projection
    </h3>
    <div className="flex gap-4 overflow-x-auto pb-2">
      {hourly && hourly.map((hour, idx) => (
        <div
          key={idx}
          className="flex-shrink-0 w-24 p-3 bg-zinc-950/40 border border-white/5 hover:border-emerald-500/30 rounded-xl flex flex-col items-center gap-2 transition-all"
        >
          <span className="text-xs text-slate-400 font-bold">{hour.time}</span>
          <WeatherIcon condition={hour.condition} sizeClass="w-8 h-8" />
          <span className="text-base font-black">{hour.temp}°</span>
        </div>
      ))}
    </div>
  </div>
);

export default HourlyForecast;