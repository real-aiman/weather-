import WeatherIcon from './WeatherIcon';

const DailyForecast = ({ forecast }) => (
  <div className="glass-cyber p-5 rounded-3xl">
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-xs uppercase tracking-widest text-emerald-400 font-black">5-Day Forecast Horizon</h3>
      <span className="text-[10px] text-emerald-300 font-mono">Live Real-time data</span>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
      {forecast && forecast.map((day, idx) => (
        <div
          key={idx}
          className="bg-zinc-950/40 hover:bg-zinc-900/60 border border-white/5 rounded-2xl p-4 flex flex-col items-center justify-between text-center transition-all group hover:border-emerald-500/25"
        >
          <p className="text-xs font-black text-slate-300 group-hover:text-white">
            {day.day.substring(0, 3)}
          </p>
          <div className="my-3">
            <WeatherIcon condition={day.condition} sizeClass="w-10 h-10 mx-auto" />
          </div>
          <div className="text-xs flex gap-2 font-mono">
            <span className="text-white font-extrabold">{day.max}°</span>
            <span className="text-slate-500">{day.min}°</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default DailyForecast;