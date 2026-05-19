export enum UserRole {
  STUDENT = 'STUDENT',
  ORGANIZER = 'ORGANIZER',
  ADMIN = 'ADMIN'
}

export enum EventStatus {
  CREATED = 'CREATED',
  LIVE = 'LIVE',
  COMPLETED = 'COMPLETED',
  ARCHIVED = 'ARCHIVED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  department: string;
  year?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  category: 'Workshop' | 'Hackathon' | 'Seminar' | 'Cultural' | 'Sports';
  date: string;
  location: string;
  organizerId: string;
  status: EventStatus;
  capacity: number;
  tags: string[];
}

export enum ParticipationStatus {
  REGISTERED = 'REGISTERED',
  ATTENDED = 'ATTENDED',
  CERTIFIED = 'CERTIFIED',
  ABSENT = 'ABSENT'
}

export interface ParticipationRecord {
  id: string;
  studentId: string;
  eventId: string;
  status: ParticipationStatus;
  registrationDate: string;
  attendanceDate?: string;
  certificateUrl?: string;
  contributionScore: number; // 0-100
}

export interface IntelligenceInsight {
  summary: string;
  recommendations: string[];
  trendAnalysis: string;
}
