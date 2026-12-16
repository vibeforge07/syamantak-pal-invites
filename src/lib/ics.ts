import { invite } from '../content/invite';

export function generateIcsCalendar(): string {
  const events = invite.ics;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Gaatchhora//Bengali Wedding Invitation//BN_EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
  ];

  for (const ev of events) {
    const dtStart = ev.start.replace(/[-:]/g, '');
    const dtEnd = ev.end.replace(/[-:]/g, '');

    // a date without a time is an all-day entry
    const kind = ev.start.length === 10 ? ';VALUE=DATE' : '';

    lines.push(
      'BEGIN:VEVENT',
      `UID:${ev.uid}`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART${kind}:${dtStart}`,
      `DTEND${kind}:${dtEnd}`,
      `SUMMARY:${ev.summary}`,
      `DESCRIPTION:${ev.description}`,
      `LOCATION:${ev.location}`,
      ...(ev.url ? [`URL:${ev.url}`] : []),
      'STATUS:CONFIRMED',
      'END:VEVENT',
    );
  }

  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadIcsFile(): void {
  const icsContent = generateIcsCalendar();
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'syamantak-rimpa-wedding.ics';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
