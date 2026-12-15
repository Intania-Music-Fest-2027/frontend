// Intania Music Fest 2027: 28 Jan 2570 (2027), 17:00-22:00 Bangkok time.
export const EVENT_START = new Date('2027-01-28T17:00:00+07:00')
export const EVENT_END = new Date('2027-01-28T22:00:00+07:00')

export const EVENT_TITLE = 'Intania Music Fest 2027'
export const EVENT_PLACE = 'ลานอินทาเนีย คณะวิศวกรรมศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย'

// 20270128T100000Z: the UTC form Google Calendar and .ics files use.
const toCalendarTime = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, '')

export const GOOGLE_CALENDAR_URL = `https://calendar.google.com/calendar/render?${new URLSearchParams(
  {
    action: 'TEMPLATE',
    text: EVENT_TITLE,
    dates: `${toCalendarTime(EVENT_START)}/${toCalendarTime(EVENT_END)}`,
    location: EVENT_PLACE,
  },
)}`

// Same event as a calendar file; Apple devices offer to add it when it opens.
export const ICS_FILE_PATH = '/intania-music-fest-2027.ics'
