import { useEffect } from 'react';

export function useWeatherTab(weatherInfo, isMetric) {
  useEffect(() => {
    if (!weatherInfo) return;
    const { location, current } = weatherInfo;

    // tab title: "12°C Łódź | Weatherloo"
    const temp = isMetric ? `${current.temp_c}°C` : `${current.temp_f}°F`;
    document.title = `${temp} ${location.name} | Weatherloo`;

    // favicon: the API icon
    const iconUrl = current.condition.icon.replace(/^\/\//, 'https://');

    document
      .querySelectorAll("link[rel~='icon']")
      .forEach((link) => link.remove());

    const link = document.createElement('link');
    link.rel = 'icon';
    link.href = iconUrl;
    document.head.appendChild(link);
  }, [weatherInfo, isMetric]);
}
