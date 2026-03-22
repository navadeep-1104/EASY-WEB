import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { User as UserIcon, Mail, Calendar, BookOpen, Award, Star, MessageCircle, Camera, Lock, Save } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { StarRating } from '../components/ui/StarRating';
import toast from 'react-hot-toast';

export const Profile = () => {
  const { user, updateProfile, changePassword } = useAuth();
  const { courses } = useApp();
  const [tab, setTab] = useState<'info' | 'password'>('info');
  const [name, setName] = useState(user?.name || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [oldPw, setOldPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');

  if (!user) return <div className="p-8 text-center">Please <Link to="/login" className="text-indigo-600">log in</Link> to view your profile.</div>;

  const enrolled = courses.filter(c => user.enrolledCourses.includes(c.id));
  const completed = courses.filter(c => user.completedCourses.includes(c.id));
  const totalVideos = enrolled.reduce((acc, c) => acc + c.videos.length, 0);
  const completedVideos = user.completedVideos.length;
  const progressPct = totalVideos > 0 ? Math.round((completedVideos / totalVideos) * 100) : 0;

  const handleSaveInfo = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, avatar });
    toast.success('Profile updated!');
  };

  const handleChangePw = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPw !== confirmPw) { toast.error("Passwords don't match"); return; }
    if (newPw.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    changePassword(newPw);
    setOldPw(''); setNewPw(''); setConfirmPw('');
    toast.success('Password changed!');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-2xl p-6 mb-6 text-white flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative">
            <img src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff&size=128`}
              alt={user.name} className="w-24 h-24 rounded-full border-4 border-white/30 object-cover" />
            <div className="absolute bottom-0 right-0 w-7 h-7 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center cursor-pointer">
              <Camera className="w-3.5 h-3.5 text-white" />
            </div>
          </div>
          <div className="text-center sm:text-left flex-1">
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-indigo-200 mt-1 capitalize">{user.role}</p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 mt-3 text-sm">
              <div className="flex items-center gap-1.5 text-indigo-200"><Mail className="w-4 h-4" /> {user.email}</div>
              <div className="flex items-center gap-1.5 text-indigo-200"><Calendar className="w-4 h-4" /> Joined {user.joinedAt}</div>
            </div>
          </div>
          {/* Stats */}
          <div className="flex gap-4 text-center">
            {[
              { label: 'Enrolled', value: user.enrolledCourses.length, icon: BookOpen },
              { label: 'Completed', value: user.completedCourses.length, icon: Award },
              { label: 'Ratings', value: user.ratings.length, icon: Star },
              { label: 'Comments', value: user.commentsCount, icon: MessageCircle },
            ].map(s => (
              <div key={s.label} className="flex flex-col items-center bg-white/10 rounded-xl px-3 py-2">
                <s.icon className="w-4 h-4 mb-1 text-indigo-200" />
                <span className="text-xl font-bold">{s.value}</span>
                <span className="text-xs text-indigo-200">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Edit forms */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex border-b border-gray-100">
                {[{ id: 'info', label: 'Edit Profile', icon: UserIcon }, { id: 'password', label: 'Password', icon: Lock }].map(t => (
                  <button key={t.id} onClick={() => setTab(t.id as any)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
                      tab === t.id ? 'bg-indigo-50 text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'
                    }`}>
                    <t.icon className="w-4 h-4" /> {t.label}
                  </button>
                ))}
              </div>

              {tab === 'info' && (
                <form onSubmit={handleSaveInfo} className="p-5 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input value={name} onChange={e => setName(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input value={user.email} disabled
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 text-gray-400 cursor-not-allowed" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Avatar URL</label>
                    <input value={avatar} onChange={e => setAvatar(e.target.value)} placeholder="https://..."
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <Button type="submit" className="w-full gap-2"><Save className="w-4 h-4" /> Save Changes</Button>
                </form>
              )}

              {tab === 'password' && (
                <form onSubmit={handleChangePw} className="p-5 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                    <input type="password" value={oldPw} onChange={e => setOldPw(e.target.value)} placeholder="••••••••"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                    <input type="password" value={newPw} onChange={e => setNewPw(e.target.value)} placeholder="Min 6 characters"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                    <input type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)} placeholder="Repeat"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500" />
                  </div>
                  <Button type="submit" className="w-full gap-2"><Lock className="w-4 h-4" /> Change Password</Button>
                </form>
              )}
            </div>

            {/* User Ratings */}
            {user.ratings.length > 0 && (
              <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2"><Star className="w-4 h-4 text-yellow-500" /> My Ratings</h3>
                <div className="space-y-2">
                  {user.ratings.map(r => {
                    const c = courses.find(c => c.id === r.courseId);
                    return c ? (
                      <div key={r.courseId} className="flex items-center justify-between text-sm">
                        <span className="text-gray-700 truncate flex-1 mr-2">{c.title}</span>
                        <StarRating value={r.stars} readonly size="sm" />
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Enrolled courses */}
          <div className="lg:col-span-2">
            {/* Overall progress */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">Overall Progress</h3>
                <span className="text-2xl font-bold text-indigo-600">{progressPct}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3 mb-2">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all" style={{ width: `${progressPct}%` }} />
              </div>
              <p className="text-sm text-gray-500">{completedVideos} of {totalVideos} videos completed</p>
            </div>

            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2"><BookOpen className="w-4 h-4 text-indigo-500" /> Enrolled Courses ({enrolled.length})</h3>
            {enrolled.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
                <BookOpen className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-500 mb-4">You haven't enrolled in any courses yet.</p>
                <Link to="/courses"><Button>Browse Courses</Button></Link>
              </div>
            ) : (
              <div className="space-y-4">
                {enrolled.map(course => {
                  const done = course.videos.filter(v => user.completedVideos.includes(v.id)).length;
                  const pct = Math.round((done / course.videos.length) * 100);
                  const isCompleted = user.completedCourses.includes(course.id);
                  return (
                    <div key={course.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col sm:flex-row">
                      <img src={course.thumbnail} alt={course.title} className="w-full sm:w-36 h-28 object-cover" />
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="font-semibold text-gray-900 text-sm line-clamp-2">{course.title}</h4>
                            {isCompleted && <span className="flex-shrink-0 bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium">Completed</span>}
                          </div>
                          <p className="text-xs text-gray-400 mt-1">{course.instructor}</p>
                        </div>
                        <div>
                          <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                            <span>{done}/{course.videos.length} videos</span><span>{pct}%</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-1.5 mb-3">
                            <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <Link to={`/course/${course.id}`}>
                            <Button size="sm" variant="outline" className="text-xs">Continue Learning</Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
