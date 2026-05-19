import { User, UserRole, Event, EventStatus, ParticipationRecord, ParticipationStatus } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Samruddhi Bansode',
  email: 'samruddhi.b@pccoe.edu.in',
  role: UserRole.ORGANIZER, // Defaulting to organizer for prototype visibility
  avatar: 'https://picsum.photos/seed/sam/200',
  department: 'Computer Engineering',
  year: 'TE'
};

export const MOCK_STUDENTS: User[] = [
  { id: 's1', name: 'Rahul Sharma', email: 'rahul.s@pccoe.edu.in', role: UserRole.STUDENT, avatar: 'https://picsum.photos/seed/rahul/200', department: 'IT', year: 'BE' },
  { id: 's2', name: 'Priya Verma', email: 'priya.v@pccoe.edu.in', role: UserRole.STUDENT, avatar: 'https://picsum.photos/seed/priya/200', department: 'Mechanical', year: 'SE' },
  { id: 's3', name: 'Aniket Mane', email: 'aniket.m@pccoe.edu.in', role: UserRole.STUDENT, avatar: 'https://picsum.photos/seed/aniket/200', department: 'Computer', year: 'TE' },
];

export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'PCCOE Hackathon 2024',
    description: 'A 24-hour coding challenge to solve real-world campus problems.',
    category: 'Hackathon',
    date: '2024-05-15',
    location: 'Central Reading Hall',
    organizerId: 'u1',
    status: EventStatus.LIVE,
    capacity: 200,
    tags: ['coding', 'innovation']
  },
  {
    id: 'e2',
    title: 'Cloud Computing Workshop',
    description: 'Learn the fundamentals of AWS and Azure from industry experts.',
    category: 'Workshop',
    date: '2024-06-10',
    location: 'Seminar Hall 1',
    organizerId: 'u1',
    status: EventStatus.CREATED,
    capacity: 50,
    tags: ['cloud', 'aws']
  },
  {
    id: 'e3',
    title: 'Annual Cultural Fest - Swartarang',
    description: 'A grand celebration of arts, music, and dance.',
    category: 'Cultural',
    date: '2024-03-20',
    location: 'Open Air Theater',
    organizerId: 'u1',
    status: EventStatus.COMPLETED,
    capacity: 1000,
    tags: ['arts', 'dance']
  }
];

export const MOCK_PARTICIPATION: ParticipationRecord[] = [
  { id: 'p1', studentId: 's1', eventId: 'e3', status: ParticipationStatus.CERTIFIED, registrationDate: '2024-03-01', attendanceDate: '2024-03-20', contributionScore: 85 },
  { id: 'p2', studentId: 's2', eventId: 'e3', status: ParticipationStatus.ATTENDED, registrationDate: '2024-03-05', attendanceDate: '2024-03-20', contributionScore: 70 },
  { id: 'p3', studentId: 's1', eventId: 'e1', status: ParticipationStatus.REGISTERED, registrationDate: '2024-05-01', contributionScore: 0 },
  { id: 'p4', studentId: 's3', eventId: 'e1', status: ParticipationStatus.REGISTERED, registrationDate: '2024-05-02', contributionScore: 0 },
];
