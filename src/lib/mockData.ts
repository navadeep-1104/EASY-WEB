import { User } from '../types';
import { ALL_COURSES } from './courseData';

export const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Student',
  email: 'alex@example.com',
  password: 'password123',
  role: 'student',
  avatar: 'https://i.pravatar.cc/150?u=alex',
  enrolledCourses: ['python', 'dsa'],
  completedCourses: [],
  completedVideos: ['v-py-1', 'v-py-2', 'v-ds-1'],
  ratings: [{ courseId: 'python', stars: 5 }],
  commentsCount: 2,
  joinedAt: '2025-01-15',
};

export const MOCK_ADMIN: User = {
  id: 'a1',
  name: 'Admin Sarah',
  email: 'admin@learnhub.com',
  password: 'admin123',
  role: 'admin',
  avatar: 'https://i.pravatar.cc/150?u=admin',
  enrolledCourses: [],
  completedCourses: [],
  completedVideos: [],
  ratings: [],
  commentsCount: 0,
  joinedAt: '2024-08-01',
};

// All users stored locally
export const MOCK_USERS: User[] = [MOCK_USER, MOCK_ADMIN];

// Re-export courses for backward compat
export const MOCK_COURSES = ALL_COURSES;
