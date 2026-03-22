import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { BookOpen, Award, Star, MessageCircle, Video, ArrowRight, TrendingUp, User as UserIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Dashboard = () => {
  const { user } = useAuth();
  const { courses, comments } = useApp();
  const [tab, setTab] = useState<'learning' | 'stats'>('learning');

  if (!user) return <div className="p-8 text-center"><Link to="/login" className="text-indigo-600">Please log in</Link></div>;

  const enrolled = courses.filter(c => user.enrolledCourses.includes(c.id));
  const totalVideos = enrolled.reduce((acc, c) => acc + c.videos.length, 0);
  const completedVids = user.completedVideos.length;
  const progressPct = totalVideos > 0 ? Math.round((completedVids / totalVideos) * 100) : 0;
  const myComments = comments.filter(c => c.userId === user.id);

  const STATS = [
    { label: 'Enrolled', value: user.enrolledCourses.length, icon: BookOpen, color: 'bg-blue-100 text-blue-600' },
    { label: 'Completed', value: user.completedCourses.length, icon: Award, color: 'bg-green-100 text-green-600' },
    { label: 'Videos Done', value: completedVids, icon: Video, color: 'bg-purple-100 text-purple-600' },
    { label: 'Comments', value: myComments.length, icon: MessageCircle, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff`}
              alt={user.name} className="w-14 h-14 rounded-full border-2 border-white/40 object-cover" />
            <div>
              <p className="text-indigo-200 text-sm">Welcome back,</p>
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-indigo-200 text-sm capitalize">{user.role} • Joined {user.joinedAt}</p>
            </div>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Link to="/courses"><Button className="bg-white text-indigo-600 hover:bg-indigo-50" size="sm">Browse Courses</Button></Link>
            <Link to="/chat"><Button className="border border-white/30 text-white hover:bg-white/10" variant="outline" size="sm">AI Tutor</Button></Link>
            <Link to="/profile"><Button className="border border-white/30 text-white hover:bg-white/10" variant="outline" size="sm">Profile</Button></Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map(s => (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.color}`}>
                <s.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                <p className="text-sm text-gray-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Progress */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-8">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-500" />
              <h2 className="font-semibold text-gray-900">Overall Learning Progress</h2>
            </div>
            <span className="text-xl font-bold text-indigo-600">{progressPct}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-700" style={{ width: `${progressPct}%` }} />
          </div>
          <p className="text-sm text-gray-400 mt-2">{completedVids} of {totalVideos} videos completed across {enrolled.length} courses</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6">
          {[{ id: 'learning', label: 'My Courses' }, { id: 'stats', label: 'Quick Links' }].map(t => (
            <button key={t.id} onClick={() => setTab(t.id as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                tab === t.id ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'learning' && (
          <>
            {enrolled.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
                <BookOpen className="w-14 h-14 text-gray-200 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-700 mb-2">No courses yet</h3>
                <p className="text-gray-400 mb-6">Enroll in a course to start your learning journey!</p>
                <Link to="/courses"><Button>Browse All Courses</Button></Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {enrolled.map(course => {
                  const done = course.videos.filter(v => user.completedVideos.includes(v.id)).length;
                  const pct = Math.round((done / course.videos.length) * 100);
                  const isCompleted = user.completedCourses.includes(course.id);
                  return (
                    <div key={course.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex">
                      <img src={course.thumbnail} alt={course.title} className="w-28 object-cover" />
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-1 mb-1">
                            <h3 className="font-semibold text-gray-900 text-sm line-clamp-2">{course.title}</h3>
                            {isCompleted && <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-medium flex-shrink-0">Done</span>}
                          </div>
                          <p className="text-xs text-gray-400">{course.instructor}</p>
                        </div>
                        <div>
                          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                            <span>{done}/{course.videos.length}</span><span>{pct}%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-1.5 mb-3">
                            <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <Link to={`/course/${course.id}`}>
                            <Button size="sm" className="text-xs gap-1">Continue <ArrowRight className="w-3 h-3" /></Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {tab === 'stats' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { label: 'Browse All Courses', desc: '20 courses across 4 categories', link: '/courses', icon: BookOpen, color: 'text-blue-600 bg-blue-50' },
              { label: 'Course Notes', desc: 'Access Google Drive study materials', link: '/notes', icon: Star, color: 'text-purple-600 bg-purple-50' },
              { label: 'AI Tutor Chat', desc: 'Ask programming questions instantly', link: '/chat', icon: MessageCircle, color: 'text-indigo-600 bg-indigo-50' },
              { label: 'My Profile', desc: 'View and edit your profile', link: '/profile', icon: UserIcon, color: 'text-green-600 bg-green-50' },
              { label: 'Search Courses', desc: 'Find courses quickly', link: '/search?q=', icon: TrendingUp, color: 'text-orange-600 bg-orange-50' },
            ].map(item => (
              <Link key={item.label} to={item.link}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md hover:border-indigo-200 transition-all group flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{item.label}</h3>
                  <p className="text-xs text-gray-400">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
