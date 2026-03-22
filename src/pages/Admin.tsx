import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Video, BookOpen, Users, MessageSquare, FileText, Star, ShieldCheck, Save, X } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Course, Video as VideoType, CourseNote } from '../types';
import toast from 'react-hot-toast';

type AdminTab = 'courses' | 'videos' | 'notes' | 'users' | 'comments';

const CATEGORIES = ['Programming', 'Development', 'Computer Science', 'Advanced Tech'];

const emptyForm = { title: '', description: '', category: 'Programming', thumbnail: '', instructor: '', rating: 4.5, ratingCount: 0 };

export const Admin = () => {
  const { courses, addCourse, updateCourse, deleteCourse, comments, deleteComment } = useApp();
  const { allUsers } = useAuth();
  const [tab, setTab] = useState<AdminTab>('courses');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || '');
  const [videoForm, setVideoForm] = useState({ title: '', youtubeId: '', duration: '' });
  const [noteForm, setNoteForm] = useState({ title: '', driveLink: '' });

  const totalVideos = courses.reduce((a, c) => a + c.videos.length, 0);

  const STATS = [
    { label: 'Total Courses', value: courses.length, icon: BookOpen, color: 'bg-indigo-100 text-indigo-600' },
    { label: 'Total Videos', value: totalVideos, icon: Video, color: 'bg-purple-100 text-purple-600' },
    { label: 'Total Users', value: allUsers.length, icon: Users, color: 'bg-blue-100 text-blue-600' },
    { label: 'Total Comments', value: comments.length, icon: MessageSquare, color: 'bg-orange-100 text-orange-600' },
  ];

  const TABS = [
    { id: 'courses' as AdminTab, label: 'Courses', icon: BookOpen },
    { id: 'videos' as AdminTab, label: 'Videos', icon: Video },
    { id: 'notes' as AdminTab, label: 'Notes', icon: FileText },
    { id: 'users' as AdminTab, label: 'Users', icon: Users },
    { id: 'comments' as AdminTab, label: 'Comments', icon: MessageSquare },
  ];

  const openAdd = () => { setEditId(null); setForm(emptyForm); setShowForm(true); };
  const openEdit = (c: Course) => { setEditId(c.id); setForm({ title: c.title, description: c.description, category: c.category, thumbnail: c.thumbnail, instructor: c.instructor, rating: c.rating, ratingCount: c.ratingCount }); setShowForm(true); };

  const handleSaveCourse = () => {
    if (!form.title || !form.description) { toast.error('Title and description required'); return; }
    if (editId) {
      updateCourse(editId, form);
      toast.success('Course updated!');
    } else {
      addCourse({ ...form, videos: [], notes: [] } as Omit<Course, 'id'>);
      toast.success('Course added!');
    }
    setShowForm(false);
  };

  const handleDeleteCourse = (id: string) => {
    deleteCourse(id);
    toast.success('Course deleted');
  };

  const selectedCourse = courses.find(c => c.id === selectedCourseId);

  const handleAddVideo = () => {
    if (!videoForm.title || !videoForm.youtubeId) { toast.error('Title and YouTube ID required'); return; }
    if (!selectedCourse) return;
    const newVideo: VideoType = { id: `v-${Date.now()}`, courseId: selectedCourse.id, title: videoForm.title, youtubeId: videoForm.youtubeId, duration: videoForm.duration || '10:00', order: selectedCourse.videos.length + 1 };
    updateCourse(selectedCourse.id, { videos: [...selectedCourse.videos, newVideo] });
    setVideoForm({ title: '', youtubeId: '', duration: '' });
    toast.success('Video added!');
  };

  const handleDeleteVideo = (vid: string) => {
    if (!selectedCourse) return;
    updateCourse(selectedCourse.id, { videos: selectedCourse.videos.filter(v => v.id !== vid) });
    toast.success('Video deleted');
  };

  const handleAddNote = () => {
    if (!noteForm.title || !noteForm.driveLink) { toast.error('Title and Drive link required'); return; }
    if (!selectedCourse) return;
    const newNote: CourseNote = { id: `n-${Date.now()}`, courseId: selectedCourse.id, title: noteForm.title, driveLink: noteForm.driveLink };
    updateCourse(selectedCourse.id, { notes: [...selectedCourse.notes, newNote] });
    setNoteForm({ title: '', driveLink: '' });
    toast.success('Note added!');
  };

  const handleDeleteNote = (noteId: string) => {
    if (!selectedCourse) return;
    updateCourse(selectedCourse.id, { notes: selectedCourse.notes.filter(n => n.id !== noteId) });
    toast.success('Note deleted');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Admin Panel</h1>
            <p className="text-purple-200 text-sm">Manage courses, videos, notes, users and comments</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {STATS.map(s => (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl font-bold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex overflow-x-auto border-b border-gray-100">
            {TABS.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-medium whitespace-nowrap transition-colors ${
                  tab === t.id ? 'border-b-2 border-indigo-600 text-indigo-600 bg-indigo-50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}>
                <t.icon className="w-4 h-4" /> {t.label}
              </button>
            ))}
          </div>

          <div className="p-6">
            {/* ── COURSES ── */}
            {tab === 'courses' && (
              <>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold text-gray-900">Manage Courses ({courses.length})</h2>
                  <Button onClick={openAdd} className="gap-2" size="sm"><Plus className="w-4 h-4" /> Add Course</Button>
                </div>

                {showForm && (
                  <div className="mb-6 p-5 bg-indigo-50 border border-indigo-200 rounded-xl">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-semibold text-indigo-800">{editId ? 'Edit Course' : 'Add New Course'}</h3>
                      <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-indigo-400" /></button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input placeholder="Course Title *" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400" />
                      <input placeholder="Instructor Name" value={form.instructor} onChange={e => setForm({ ...form, instructor: e.target.value })}
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400" />
                      <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
                        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                      </select>
                      <input placeholder="Thumbnail URL" value={form.thumbnail} onChange={e => setForm({ ...form, thumbnail: e.target.value })}
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-400" />
                      <textarea placeholder="Description *" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                        className="sm:col-span-2 border border-gray-300 rounded-lg px-3 py-2 text-sm resize-none h-20 focus:ring-2 focus:ring-indigo-400" />
                    </div>
                    <div className="flex justify-end gap-2 mt-3">
                      <Button variant="outline" size="sm" onClick={() => setShowForm(false)}>Cancel</Button>
                      <Button size="sm" onClick={handleSaveCourse} className="gap-2"><Save className="w-4 h-4" />{editId ? 'Update' : 'Add'} Course</Button>
                    </div>
                  </div>
                )}

                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead><tr className="border-b border-gray-100">
                      <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Course</th>
                      <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Category</th>
                      <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Videos</th>
                      <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Rating</th>
                      <th className="py-2 px-3"></th>
                    </tr></thead>
                    <tbody className="divide-y divide-gray-50">
                      {courses.map(c => (
                        <tr key={c.id} className="hover:bg-gray-50">
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-3">
                              {c.thumbnail && <img src={c.thumbnail} alt="" className="w-10 h-8 object-cover rounded" />}
                              <div>
                                <p className="font-medium text-sm text-gray-900 line-clamp-1">{c.title}</p>
                                <p className="text-xs text-gray-400">{c.instructor}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3"><span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">{c.category}</span></td>
                          <td className="py-3 px-3 text-sm text-gray-500">{c.videos.length}</td>
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-1 text-sm">
                              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {c.rating}
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <div className="flex items-center justify-end gap-2">
                              <button onClick={() => openEdit(c)} className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><Edit className="w-4 h-4" /></button>
                              <button onClick={() => handleDeleteCourse(c.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* ── VIDEOS ── */}
            {tab === 'videos' && (
              <>
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <h2 className="font-bold text-gray-900">Manage Videos</h2>
                  <select value={selectedCourseId} onChange={e => setSelectedCourseId(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm min-w-48 flex-1 max-w-sm">
                    {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </div>
                {/* Add video form */}
                <div className="mb-5 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                  <h3 className="text-sm font-semibold text-blue-800 mb-3">Add New Video</h3>
                  <div className="flex flex-wrap gap-3">
                    <input placeholder="Video Title *" value={videoForm.title} onChange={e => setVideoForm({ ...videoForm, title: e.target.value })}
                      className="flex-1 min-w-40 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                    <input placeholder="YouTube Video ID *" value={videoForm.youtubeId} onChange={e => setVideoForm({ ...videoForm, youtubeId: e.target.value })}
                      className="flex-1 min-w-40 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                    <input placeholder="Duration (e.g. 12:30)" value={videoForm.duration} onChange={e => setVideoForm({ ...videoForm, duration: e.target.value })}
                      className="w-36 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                    <Button size="sm" onClick={handleAddVideo} className="gap-2"><Plus className="w-4 h-4" /> Add</Button>
                  </div>
                </div>
                {/* Video list */}
                <div className="space-y-2">
                  {selectedCourse?.videos.map((v, i) => (
                    <div key={v.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-medium text-gray-400 w-5">{i + 1}</span>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{v.title}</p>
                          <p className="text-xs text-gray-400">ID: {v.youtubeId} • {v.duration}</p>
                        </div>
                      </div>
                      <button onClick={() => handleDeleteVideo(v.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  {selectedCourse?.videos.length === 0 && <p className="text-center text-gray-400 py-6">No videos yet.</p>}
                </div>
              </>
            )}

            {/* ── NOTES ── */}
            {tab === 'notes' && (
              <>
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <h2 className="font-bold text-gray-900">Manage Notes</h2>
                  <select value={selectedCourseId} onChange={e => setSelectedCourseId(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm min-w-48 flex-1 max-w-sm">
                    {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </div>
                <div className="mb-5 p-4 bg-green-50 border border-green-200 rounded-xl">
                  <h3 className="text-sm font-semibold text-green-800 mb-3">Add Note / Resource</h3>
                  <div className="flex flex-wrap gap-3">
                    <input placeholder="Note Title *" value={noteForm.title} onChange={e => setNoteForm({ ...noteForm, title: e.target.value })}
                      className="flex-1 min-w-40 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                    <input placeholder="Google Drive Link *" value={noteForm.driveLink} onChange={e => setNoteForm({ ...noteForm, driveLink: e.target.value })}
                      className="flex-1 min-w-60 border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                    <Button size="sm" onClick={handleAddNote} className="gap-2"><Plus className="w-4 h-4" /> Add</Button>
                  </div>
                </div>
                <div className="space-y-2">
                  {selectedCourse?.notes.map(n => (
                    <div key={n.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{n.title}</p>
                        <p className="text-xs text-blue-500 truncate max-w-xs">{n.driveLink}</p>
                      </div>
                      <button onClick={() => handleDeleteNote(n.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  {selectedCourse?.notes.length === 0 && <p className="text-center text-gray-400 py-6">No notes yet.</p>}
                </div>
              </>
            )}

            {/* ── USERS ── */}
            {tab === 'users' && (
              <>
                <h2 className="font-bold text-gray-900 mb-4">Registered Users ({allUsers.length})</h2>
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead><tr className="border-b border-gray-100">
                      <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">User</th>
                      <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Role</th>
                      <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Enrolled</th>
                      <th className="text-left py-2 px-3 text-xs font-semibold text-gray-500 uppercase">Joined</th>
                    </tr></thead>
                    <tbody className="divide-y divide-gray-50">
                      {allUsers.map(u => (
                        <tr key={u.id} className="hover:bg-gray-50">
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-3">
                              <img src={u.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=e0e7ff&color=4f46e5`}
                                alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                              <div>
                                <p className="font-medium text-sm text-gray-900">{u.name}</p>
                                <p className="text-xs text-gray-400">{u.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                              {u.role}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-sm text-gray-500">{u.enrolledCourses.length} courses</td>
                          <td className="py-3 px-3 text-xs text-gray-400">{u.joinedAt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* ── COMMENTS ── */}
            {tab === 'comments' && (
              <>
                <h2 className="font-bold text-gray-900 mb-4">All Comments ({comments.length})</h2>
                {comments.length === 0 ? (
                  <p className="text-center text-gray-400 py-8">No comments yet.</p>
                ) : (
                  <div className="space-y-3">
                    {comments.map(c => {
                      const course = courses.find(co => co.id === c.courseId);
                      return (
                        <div key={c.id} className="flex items-start justify-between p-4 bg-gray-50 rounded-xl">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-sm text-gray-900">{c.userName}</span>
                              <span className="text-xs text-gray-400">•</span>
                              <span className="text-xs text-indigo-600">{course?.title || 'Unknown course'}</span>
                              <span className="text-xs text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</span>
                            </div>
                            <p className="text-sm text-gray-700">{c.content}</p>
                            {c.replies.length > 0 && <p className="text-xs text-gray-400 mt-1">{c.replies.length} repl{c.replies.length > 1 ? 'ies' : 'y'}</p>}
                          </div>
                          <button onClick={() => { deleteComment(c.id); toast.success('Comment deleted'); }}
                            className="ml-3 p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg flex-shrink-0">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
