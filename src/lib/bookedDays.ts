// Reads the public "Boarding availability" Google Calendar and works out how busy
// each day is, as "YYYY-MM-DD" keys in the site's time zone:
//
//   'home': a dog is staying at our home: the event is coloured yellow ("Banana"),
//           or its title says boarding or daycare (see DOG_AT_HOME_WORDS).
//           Boarding, daycare and house sitting are taken; walks and drop-ins are open.
//   'full': any other event that blocks the day (house sitting, a day off).
//           Every service is taken.
//
// Short timed events (under 3 hours), such as a walk or a drop-in visit, never
// block a day, so the owner can keep them on the calendar as reminders.
// Cancelled events are skipped too.
//
// Google Calendar's "Free"/"Busy" setting is deliberately not used: new all-day
// events are "Free" by default, so honouring it would hide most bookings.

export type DayLevel = 'home' | 'full';

/** Google Calendar's colour id for "Banana" (yellow): a dog staying at our home. */
const DOG_AT_HOME_COLOR = '5';

/**
 * Words in an event title that also mean a dog is staying at our home, in any
 * capitals: "Boarding – Max", "doggy daycare", "Day care Bella".
 */
const DOG_AT_HOME_WORDS = /boarding|day[\s-]*care/i;

/** Timed events shorter than this are walks or drop-ins and don't block the day. */
const SHORT_EVENT_MS = 3 * 60 * 60 * 1000;

interface CalendarEvent {
  status?: string;
  colorId?: string;
  summary?: string; // the event title
  start: { date?: string; dateTime?: string };
  end: { date?: string; dateTime?: string };
}

/** "YYYY-MM-DD" for an instant, as seen in the given time zone. */
export function dayKey(date: Date, timeZone: string): string {
  // en-CA formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}

/** Adds days to a "YYYY-MM-DD" key. */
export function addDays(key: string, days: number): string {
  const d = new Date(`${key}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** First and last day (inclusive) an event covers. */
function eventDays(event: CalendarEvent, timeZone: string): [string, string] {
  if (event.start.date && event.end.date) {
    // All-day event: the end date is exclusive.
    return [event.start.date, addDays(event.end.date, -1)];
  }
  const start = new Date(event.start.dateTime!);
  const end = new Date(new Date(event.end.dateTime!).getTime() - 1);
  return [dayKey(start, timeZone), dayKey(end, timeZone)];
}

/** A walk or drop-in: a timed event under 3 hours. All-day events always count. */
function isShortVisit(event: CalendarEvent): boolean {
  if (!event.start.dateTime || !event.end.dateTime) return false;
  return new Date(event.end.dateTime).getTime() - new Date(event.start.dateTime).getTime() < SHORT_EVENT_MS;
}

export async function fetchBusyDays(opts: {
  calendarId: string;
  apiKey: string;
  timeZone: string;
  from: Date;
  to: Date;
}): Promise<Map<string, DayLevel>> {
  const params = new URLSearchParams({
    key: opts.apiKey,
    timeMin: opts.from.toISOString(),
    timeMax: opts.to.toISOString(),
    singleEvents: 'true', // expand repeating events
    maxResults: '2500',
    // The title is only checked for DOG_AT_HOME_WORDS, never shown on the page.
    fields: 'items(status,colorId,summary,start,end)',
  });
  const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(opts.calendarId)}/events?${params}`;

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Google Calendar returned ${response.status}`);
  const { items = [] } = (await response.json()) as { items?: CalendarEvent[] };

  const busy = new Map<string, DayLevel>();
  for (const event of items) {
    if (event.status === 'cancelled') continue;
    if (isShortVisit(event)) continue;
    const dogAtHome = event.colorId === DOG_AT_HOME_COLOR || DOG_AT_HOME_WORDS.test(event.summary ?? '');
    const level: DayLevel = dogAtHome ? 'home' : 'full';
    const [first, last] = eventDays(event, opts.timeZone);
    for (let day = first; day <= last; day = addDays(day, 1)) {
      // 'full' wins: a day with both kinds of event is fully booked.
      if (busy.get(day) !== 'full') busy.set(day, level);
    }
  }
  return busy;
}
