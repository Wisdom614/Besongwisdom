import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

const bueaFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: PROFILE.timeZone,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

export function useBueaClock(): string {
  const [time, setTime] = useState<string>(() => bueaFormatter.format(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(bueaFormatter.format(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
