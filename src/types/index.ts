export type Role = 'student' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: Role;
  avatar?: string;
  enrolledCourses: string[];
  completedCourses: string[];
  completedVideos: string[];
  ratings: Rating[];
  commentsCount: number;
  joinedAt: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  rating: number;
  ratingCount: number;
  instructor: string;
  videos: Video[];
  notes: CourseNote[];
}

export interface Video {
  id: string;
  courseId: string;
  title: string;
  youtubeId: string;
  duration: string;
  order: number;
  description?: string;
}

export interface CourseNote {
  id: string;
  courseId: string;
  title: string;
  driveLink: string;
}

export interface Rating {
  courseId: string;
  stars: number;
}

export interface Comment {
  id: string;
  videoId: string;
  courseId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  createdAt: string;
  replies: Reply[];
}

export interface Reply {
  id: string;
  commentId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  createdAt: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: string;
}
