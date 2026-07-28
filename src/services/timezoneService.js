// World Time Zone & IST Helper Service

export const TIMEZONES = [
  { code: 'IST', name: 'India Standard Time', zone: 'Asia/Kolkata' },
  { code: 'PST / PDT', name: 'Pacific Standard / Daylight Time', zone: 'America/Los_Angeles' },
  { code: 'EST / EDT', name: 'Eastern Standard / Daylight Time', zone: 'America/New_York' },
  { code: 'CST / CDT', name: 'Central Standard / Daylight Time', zone: 'America/Chicago' },
  { code: 'MST / MDT', name: 'Mountain Standard / Daylight Time', zone: 'America/Denver' },
  { code: 'GMT / UTC', name: 'Greenwich Mean Time / UTC', zone: 'UTC' },
  { code: 'BST', name: 'British Summer Time', zone: 'Europe/London' },
  { code: 'CET', name: 'Central European Time', zone: 'Europe/Paris' },
  { code: 'EET', name: 'Eastern European Time', zone: 'Europe/Athens' },
  { code: 'GST', name: 'Gulf Standard Time', zone: 'Asia/Dubai' },
  { code: 'SGT', name: 'Singapore Time', zone: 'Asia/Singapore' },
  { code: 'JST', name: 'Japan Standard Time', zone: 'Asia/Tokyo' },
  { code: 'AEST', name: 'Australian Eastern Standard Time', zone: 'Australia/Sydney' },
  { code: 'HKT', name: 'Hong Kong Time', zone: 'Asia/Hong_Kong' },
  { code: 'NZST', name: 'New Zealand Standard Time', zone: 'Pacific/Auckland' }
];

export const getISTGreeting = () => {
  const options = { timeZone: 'Asia/Kolkata', hour: 'numeric', hour12: false };
  const hour = parseInt(new Intl.DateTimeFormat([], options).format(new Date()), 10);

  if (hour >= 5 && hour < 12) return 'Good Morning ☀️';
  if (hour >= 12 && hour < 17) return 'Good Afternoon 🌤️';
  if (hour >= 17 && hour < 22) return 'Good Evening 🌙';
  return 'Good Night 🌌';
};

export const getFormattedISTTime = () => {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }).format(new Date());
};

export const getFormattedISTDate = () => {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date());
};

export const getTimeInZone = (zoneName) => {
  try {
    const now = new Date();
    const timeStr = new Intl.DateTimeFormat('en-US', {
      timeZone: zoneName,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(now);

    const dateStr = new Intl.DateTimeFormat('en-US', {
      timeZone: zoneName,
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    }).format(now);

    return { timeStr, dateStr };
  } catch (e) {
    return { timeStr: '--:--', dateStr: 'Invalid Zone' };
  }
};

export const convertTimeBetweenZones = (timeString, dateString, fromZone, toZone) => {
  try {
    const combinedStr = `${dateString} ${timeString}`;
    const dt = new Date(combinedStr);

    if (isNaN(dt.getTime())) return null;

    const formattedTargetDate = new Intl.DateTimeFormat('en-US', {
      timeZone: toZone,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(dt);

    const formattedTargetTime = new Intl.DateTimeFormat('en-US', {
      timeZone: toZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).format(dt);

    return {
      date: formattedTargetDate,
      time: formattedTargetTime
    };
  } catch (e) {
    console.error('Timezone conversion error:', e);
    return null;
  }
};
