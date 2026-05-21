const WeatherIcon = ({ condition, sizeClass = 'w-16 h-16' }) => {
  switch (condition) {
    case 'Clear':
      return (
        <svg className={`${sizeClass} text-yellow-400 animate-rotate-slow`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <circle cx="12" cy="12" r="5" strokeWidth="2" fill="rgba(234,179,8,0.25)" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
            d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42m12.72-12.72l1.42-1.42" />
        </svg>
      );
    case 'Rain':
      return (
        <svg className={`${sizeClass} text-cyan-400`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
            d="M20 10a5 5 0 00-5-5h-.5A7.5 7.5 0 005.14 10H5a5 5 0 000 10h15a5 5 0 000-10z" />
          <path strokeLinecap="round" strokeWidth="1.8" d="M9 14v5M12 15v5M15 14v5" />
        </svg>
      );
    case 'Snow':
      return (
        <svg className={`${sizeClass} text-zinc-100`} style={{ animation: 'bounce 3s ease-in-out infinite' }}
          fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v18m9-9H3m15-6L6 18M6 6l12 12" />
        </svg>
      );
    case 'Thunderstorm':
      return (
        <svg className={`${sizeClass} text-purple-400`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
            d="M20 10a5 5 0 00-5-5h-.5A7.5 7.5 0 005.14 10H5a5 5 0 000 10h15a5 5 0 000-10z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
            d="M13 11l-3 4h4l-2 5" fill="rgba(168,85,247,0.2)" />
        </svg>
      );
    default:
      return (
        <svg className={`${sizeClass} text-slate-300`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
            d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      );
  }
};

export default WeatherIcon;