const SearchBar = ({
  location, setLocation, onSearch, onGeoLocate,
  isListening, toggleListening, recentSearches
}) => {
  return (
    <section className="mb-6 flex flex-col md:flex-row gap-4 items-center">
      <div className="relative flex-1 w-full">
        <input
          type="text"
          placeholder="Explore live weather of any city... (e.g. Paris, Tokyo, Lahore)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSearch(location)}
          className="w-full px-5 py-3.5 bg-zinc-950/75 border border-white/5 rounded-2xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 backdrop-blur-md"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
          <button
            onClick={toggleListening}
            title="Voice Search"
            className={`p-2.5 rounded-xl transition-all ${isListening
              ? 'bg-rose-500/30 text-rose-400 animate-pulse'
              : 'text-slate-500 hover:text-emerald-400 hover:bg-white/5'}`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4" />
            </svg>
          </button>
          <button
            onClick={onGeoLocate}
            title="Use My Location"
            className="p-2.5 text-slate-500 hover:text-emerald-400 hover:bg-white/5 rounded-xl transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M17.657 16.657L13.414 20.9M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <button
            onClick={() => onSearch(location)}
            className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-purple-600 rounded-xl font-semibold hover:shadow-lg hover:shadow-emerald-500/20 transition-all text-sm"
          >
            Search
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 items-center justify-start w-full md:w-auto">
        <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Recent:</span>
        {recentSearches.map((entry, idx) => (
          <button
            key={idx}
            onClick={() => { setLocation(entry); onSearch(entry); }}
            className="px-3 py-1.5 bg-white/5 hover:bg-emerald-500/15 hover:border-emerald-500/30 text-xs border border-white/5 rounded-full text-slate-300 hover:text-emerald-300 transition-all"
          >
            {entry}
          </button>
        ))}
      </div>
    </section>
  );
};

export default SearchBar;