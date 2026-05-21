export const convertWmoToCondition = (code) => {
  if ([0].includes(code)) return 'Clear';
  if ([1, 2, 3, 45, 48].includes(code)) return 'Clouds';
  if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Rain';
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snow';
  if ([95, 96, 99].includes(code)) return 'Thunderstorm';
  return 'Clouds';
};

export const convertWmoToDesc = (code) => {
  const descMap = {
    0: 'Clear sky',
    1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast skies',
    45: 'Dense fog', 48: 'Depositing rime fog',
    51: 'Light drizzle', 53: 'Moderate drizzle', 55: 'Dense drizzle',
    61: 'Slight rain showers', 63: 'Moderate rain', 65: 'Heavy downpour',
    71: 'Slight snowfall', 73: 'Moderate snowfall', 75: 'Heavy snowfall blizzard',
    80: 'Slight rain showers', 81: 'Moderate rain showers', 82: 'Violent rain showers',
    95: 'Thunderstorm activity', 96: 'Thunderstorm with slight hail', 99: 'Severe thunderstorm',
  };
  return descMap[code] || 'Atmospheric conditions';
};

export const getBackgroundGradient = (condition) => {
  switch (condition) {
    case 'Clear':       return 'from-[#221c0e] via-[#090514] to-[#010103]';
    case 'Rain':        return 'from-[#032321] via-[#030712] to-[#010103]';
    case 'Snow':        return 'from-[#0a2537] via-[#08080c] to-[#010103]';
    case 'Thunderstorm':return 'from-[#3b0d27] via-[#0c051a] to-[#010103]';
    default:            return 'from-[#140b28] via-[#050508] to-[#010103]';
  }
};