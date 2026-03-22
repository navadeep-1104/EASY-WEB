import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { MOCK_USER, MOCK_ADMIN, MOCK_USERS } from '../lib/mockData';

interface AuthContextType {
  user: User | null;
  allUsers: User[];
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  changePassword: (newPassword: string) => void;
  enrollCourse: (courseId: string) => void;
  completeCourse: (courseId: string) => void;
  addCompletedVideo: (videoId: string) => void;
  addRating: (courseId: string, stars: number) => void;
  incrementComments: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'learnhub_user';
const USERS_KEY = 'learnhub_users';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>(MOCK_USERS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem(STORAGE_KEY);
    const storedUsers = localStorage.getItem(USERS_KEY);
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedUsers) setAllUsers(JSON.parse(storedUsers));
    else {
      localStorage.setItem(USERS_KEY, JSON.stringify(MOCK_USERS));
    }
    setIsLoading(false);
  }, []);

  const persistUser = (u: User) => {
    setUser(u);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    // also update in allUsers
    setAllUsers(prev => {
      const updated = prev.map(p => p.id === u.id ? u : p);
      localStorage.setItem(USERS_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const stored: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const found = stored.find(u => u.email === email && u.password === password);
    if (found) {
      setUser(found);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(found));
      setIsLoading(false);
      return true;
    }
    // demo fallback
    if (email === 'admin@learnhub.com') { persistUser(MOCK_ADMIN); setIsLoading(false); return true; }
    if (email === 'alex@example.com') { persistUser(MOCK_USER); setIsLoading(false); return true; }
    setIsLoading(false);
    return false;
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    const stored: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    if (stored.find(u => u.email === email)) return false;
    const newUser: User = {
      id: `u${Date.now()}`,
      name, email, password,
      role: 'student',
      enrolledCourses: [],
      completedCourses: [],
      completedVideos: [],
      ratings: [],
      commentsCount: 0,
      joinedAt: new Date().toISOString().split('T')[0],
    };
    const updated = [...stored, newUser];
    localStorage.setItem(USERS_KEY, JSON.stringify(updated));
    setAllUsers(updated);
    setUser(newUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    persistUser(updated);
  };

  const changePassword = (newPassword: string) => {
    if (!user) return;
    persistUser({ ...user, password: newPassword });
  };

  const enrollCourse = (courseId: string) => {
    if (!user || user.enrolledCourses.includes(courseId)) return;
    persistUser({ ...user, enrolledCourses: [...user.enrolledCourses, courseId] });
  };

  const completeCourse = (courseId: string) => {
    if (!user || user.completedCourses.includes(courseId)) return;
    persistUser({ ...user, completedCourses: [...user.completedCourses, courseId] });
  };

  const addCompletedVideo = (videoId: string) => {
    if (!user || user.completedVideos.includes(videoId)) return;
    persistUser({ ...user, completedVideos: [...user.completedVideos, videoId] });
  };

  const addRating = (courseId: string, stars: number) => {
    if (!user) return;
    const existing = user.ratings.findIndex(r => r.courseId === courseId);
    const ratings = existing >= 0
      ? user.ratings.map((r, i) => i === existing ? { courseId, stars } : r)
      : [...user.ratings, { courseId, stars }];
    persistUser({ ...user, ratings });
  };

  const incrementComments = () => {
    if (!user) return;
    persistUser({ ...user, commentsCount: user.commentsCount + 1 });
  };

  return (
    <AuthContext.Provider value={{
      user, allUsers, login, register, logout,
      updateProfile, changePassword,
      enrollCourse, completeCourse, addCompletedVideo,
      addRating, incrementComments, isLoading,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
