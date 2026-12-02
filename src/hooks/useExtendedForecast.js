import { useEffect, useState } from 'react';
import { fetchExtendedForecast } from '../openMeteo';

export default function useExtendedForecast(lat, lon) {
  const [days, setDays] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    setDays([]);

    fetchExtendedForecast(lat, lon, controller.signal)
      .then(setDays)
      .catch((err) => {
        if (err.name !== 'AbortError')
          console.warn('Extended forecast unavailable:', err);
      });

    return () => controller.abort();
  }, [lat, lon]);

  return days;
}
