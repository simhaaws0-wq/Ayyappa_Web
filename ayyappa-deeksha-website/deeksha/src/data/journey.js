import { AlarmClock, Flame, Car, Utensils, GraduationCap, Home, Sparkles, Bike, Scale, Soup, Footprints, Moon, Heart, ShieldCheck, ListChecks, Briefcase } from 'lucide-react'

export const TOTAL_DAYS = 41
export const DEFAULT_START = '2026-11-21'

// start / end are minutes after midnight
export const schedule = [
  { time: '04:00 AM', start: 240, end: 240, title: 'Wake Up', icon: AlarmClock, points: ['Wake up early in the morning.', 'Start my day with devotion and discipline.'] },
  { time: '04:00 AM – 06:00 AM', start: 240, end: 360, title: 'Morning Pooja', icon: Flame, points: ['Perform my morning pooja.', 'Pray to Lord Ayyappa.', 'Begin the day with positive energy.'] },
  { time: '06:00 AM – 12:00 PM', start: 360, end: 720, title: 'Uber Work', icon: Car, points: ['Go out for Uber work.', 'Work hard and manage my responsibilities.', 'Balance my work with my spiritual journey.'] },
  { time: '12:00 PM – 02:30 PM', start: 720, end: 870, title: 'Return Home & Biksha', icon: Utensils, points: ['Return home.', 'Take a bath.', 'Go for Biksha, the traditional food offering during Mala Deeksha.'] },
  { time: '02:30 PM – 05:30 PM', start: 870, end: 1050, title: 'Xtreme Tech Institution', icon: GraduationCap, points: ['Attend classes.', 'Focus on learning and improving my technical skills.', 'Work towards my future career.'] },
  { time: '05:30 PM – 06:30 PM', start: 1050, end: 1110, title: 'Return Home & Preparation', icon: Home, points: ['Come back home.', 'Prepare for evening pooja.'] },
  { time: '06:30 PM – 07:30 PM', start: 1110, end: 1170, title: 'Evening Pooja', icon: Sparkles, points: ['Perform evening pooja.', 'Spend peaceful time in devotion to Lord Ayyappa.'] },
  { time: '07:30 PM – 08:00 PM', start: 1170, end: 1200, title: 'Travel to Advocate Office', icon: Bike, points: ['Continue my daily responsibilities.'] },
  { time: '08:00 PM – 10:00 PM', start: 1200, end: 1320, title: 'Advocate Office', icon: Scale, points: ['Spend time at the advocate office.', 'Learn, work, and develop professional experience.'] },
  { time: '10:00 PM – 10:30 PM', start: 1320, end: 1350, title: 'Tiffin', icon: Soup, points: ['Have my dinner / tiffin.'] },
  { time: '10:30 PM – 12:00 AM', start: 1350, end: 1440, title: 'Padipooja', icon: Footprints, points: ['Perform Padipooja.', 'End my day with devotion, prayers, and spiritual discipline.'] },
  { time: '12:00 AM', start: 0, end: 240, title: 'Sleep', icon: Moon, points: ['Rest and prepare for another disciplined day.'] },
]

export const commitments = [
  ['wake', 'Wake up at 4 AM', AlarmClock],
  ['pooja', 'Morning and evening pooja', Flame],
  ['mala', 'Follow Mala Deeksha discipline', ShieldCheck],
  ['duties', 'Maintain daily responsibilities', ListChecks],
  ['work', 'Work hard for my future', Briefcase],
  ['study', 'Continue technical education', GraduationCap],
  ['biksha', 'Participate in Biksha', Utensils],
  ['padi', 'Perform Padipooja', Footprints],
  ['mind', 'Maintain devotion and positive thoughts', Heart],
]

export const balance = [
  { title: 'Spirituality', sub: 'Lord Ayyappa devotion', icon: Flame, hours: 'Pooja and Padipooja', text: 'Morning pooja, evening pooja and Padipooja hold my day together.' },
  { title: 'Work', sub: 'Uber driving', icon: Car, hours: '06:00 AM – 12:00 PM', text: 'My mornings on the road are how I carry my responsibilities.' },
  { title: 'Education', sub: 'Xtreme Tech Institution', icon: GraduationCap, hours: '02:30 PM – 05:30 PM', text: 'I build the technical skills my future career needs.' },
  { title: 'Professional Learning', sub: 'Advocate Office', icon: Scale, hours: '08:00 PM – 10:00 PM', text: 'I learn, work and gain professional experience.' },
  { title: 'Personal Discipline', sub: 'Daily routine', icon: ShieldCheck, hours: '04:00 AM – 12:00 AM', text: 'Every hour has a purpose, from waking up to Padipooja.' },
]

export const diaryFields = [
  ['happened', 'What happened today?'],
  ['learned', 'What did I learn?'],
  ['challenges', 'What challenges did I face?'],
  ['discipline', 'How did I maintain my discipline?'],
  ['spiritual', 'My spiritual experience'],
  ['memorable', 'My memorable moments'],
]
