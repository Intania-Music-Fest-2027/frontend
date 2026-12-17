// Intania Music Fest 2027: 28 Jan 2570 (2027), 17:00 Bangkok time.
export const EVENT_START = new Date('2027-01-28T17:00:00+07:00')

export type TicketMilestone = {
  date: string
  title: string
  description: string
}

export const TICKET_SCHEDULE: readonly TicketMilestone[] = [
  // {
  //   date: '11 ม.ค. 2570',
  //   title: 'เปิดให้รับบัตรอาหาร',
  //   description: 'แสดง QR ให้ทีมงานแสกน',
  // },
  {
    date: '28 ม.ค. 2570',
    title: 'เปิดให้แสกนเข้างาน',
    description: 'ณ ลานอินทาเนีย',
  },
]
