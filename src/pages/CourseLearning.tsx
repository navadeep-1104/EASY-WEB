import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PlayCircle, FileText, MessageSquare, CheckCircle, Send, Trash2, ChevronLeft, ExternalLink, Star, Reply as ReplyIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { StarRating } from '../components/ui/StarRating';
import { Button } from '../components/ui/Button';
import toast from 'react-hot-toast';

export const CourseLearning = () => {
  const { id } = useParams<{ id: string }>();
  const { courses, comments, addComment, addReply, deleteComment, addRatingToCourse } = useApp();
  const { user, addCompletedVideo, addRating, enrollCourse, incrementComments } = useAuth();

  const course = courses.find(c => c.id === id) || courses[0];
  const [activeVideoId, setActiveVideoId] = useState(course?.videos[0]?.id || '');
  const [activeTab, setActiveTab] = useState<'comments' | 'notes'>('comments');
  const [commentText, setCommentText] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  if (!course) return <div className="p-8 text-center text-gray-500">Course not found.</div>;

  const activeVideo = course.videos.find(v => v.id === activeVideoId) || course.videos[0];
  const courseComments = comments.filter(c => c.courseId === course.id && c.videoId === activeVideoId);
  const userRating = user?.ratings.find(r => r.courseId === course.id)?.stars || 0;
  const completedCount = course.videos.filter(v => user?.completedVideos.includes(v.id)).length;
  const progress = Math.round((completedCount / course.videos.length) * 100);

  const handleMarkComplete = () => {
    if (!user) { toast.error('Please login first'); return; }
    addCompletedVideo(activeVideo.id);
    toast.success('Video marked as complete! ✅');
  };

  const handleRate = (stars: number) => {
    if (!user) { toast.error('Please login to rate'); return; }
    const prev = user.ratings.find(r => r.courseId === course.id)?.stars;
    addRating(course.id, stars);
    addRatingToCourse(course.id, stars, prev);
    toast.success(`Rated ${stars} star${stars > 1 ? 's' : ''}!`);
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to comment'); return; }
    if (!commentText.trim()) return;
    addComment({ courseId: course.id, videoId: activeVideo.id, userId: user.id, userName: user.name, userAvatar: user.avatar, content: commentText });
    incrementComments();
    setCommentText('');
    toast.success('Comment posted!');
  };

  const handleReply = (commentId: string) => {
    if (!user) { toast.error('Please login to reply'); return; }
    if (!replyText.trim()) return;
    addReply(commentId, { commentId, userId: user.id, userName: user.name, userAvatar: user.avatar, content: replyText });
    setReplyingTo(null);
    setReplyText('');
    toast.success('Reply added!');
  };

  const fmt = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row" style={{ height: 'calc(100vh - 4rem)' }}>
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-y-auto bg-gray-50">
        {/* Video */}
        <div className="w-full bg-black aspect-video relative">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0&modestbranding=1`}
            title={activeVideo.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <div className="p-6 max-w-4xl mx-auto w-full">
          {/* Breadcrumb */}
          <Link to="/courses" className="inline-flex items-center gap-1 text-sm text-indigo-600 hover:underline mb-4">
            <ChevronLeft className="w-4 h-4" /> Back to Courses
          </Link>

          <h1 className="text-2xl font-bold text-gray-900 mb-1">{activeVideo.title}</h1>
          <p className="text-gray-500 text-sm mb-4">{course.title} • {course.instructor} • {activeVideo.duration}</p>

          {/* Actions row */}
          <div className="flex flex-wrap items-center gap-4 mb-6 p-4 bg-white rounded-xl border border-gray-200">
            {/* Progress */}
            <div className="flex-1 min-w-40">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                <span>Progress</span><span>{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-indigo-600 h-2 rounded-full transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
            {/* Rate */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Your rating:</span>
              <StarRating value={userRating} onChange={handleRate} size="sm" />
            </div>
            {/* Mark complete */}
            <Button size="sm" onClick={handleMarkComplete}
              className={user?.completedVideos.includes(activeVideo.id) ? 'bg-green-600 hover:bg-green-700' : ''}>
              {user?.completedVideos.includes(activeVideo.id) ? '✓ Completed' : 'Mark Complete'}
            </Button>
            <Button size="sm" variant="outline" onClick={() => { if (!user) { toast.error('Login to enroll'); return; } enrollCourse(course.id); toast.success('Enrolled!'); }}>
              {user?.enrolledCourses.includes(course.id) ? '✓ Enrolled' : 'Enroll'}
            </Button>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200 mb-6">
            <nav className="flex space-x-6">
              {(['comments', 'notes'] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`py-3 px-1 border-b-2 font-medium text-sm flex items-center gap-2 capitalize ${
                    activeTab === tab ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}>
                  {tab === 'comments' ? <MessageSquare className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                  {tab === 'comments' ? `Comments (${courseComments.length})` : 'Notes & Resources'}
                </button>
              ))}
            </nav>
          </div>

          {/* Comments Tab */}
          {activeTab === 'comments' && (
            <div className="pb-12">
              {user && (
                <form onSubmit={handleComment} className="mb-8 flex gap-3">
                  <img src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff`}
                    alt={user.name} className="w-10 h-10 rounded-full flex-shrink-0 object-cover" />
                  <div className="flex-1">
                    <textarea value={commentText} onChange={e => setCommentText(e.target.value)}
                      placeholder="Ask a question or leave a comment..."
                      className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none h-20" />
                    <div className="mt-2 flex justify-end">
                      <Button type="submit" size="sm" disabled={!commentText.trim()} className="gap-2">
                        <Send className="w-3 h-3" /> Post Comment
                      </Button>
                    </div>
                  </div>
                </form>
              )}

              <div className="space-y-6">
                {courseComments.length === 0 && (
                  <p className="text-center text-gray-400 py-8">No comments yet. Be the first to ask a question!</p>
                )}
                {courseComments.map(comment => (
                  <div key={comment.id} className="flex gap-3">
                    <img src={comment.userAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(comment.userName)}&background=e0e7ff&color=4f46e5`}
                      alt={comment.userName} className="w-9 h-9 rounded-full flex-shrink-0 object-cover" />
                    <div className="flex-1">
                      <div className="bg-white rounded-xl border border-gray-100 p-3">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-gray-900">{comment.userName}</span>
                            <span className="text-xs text-gray-400">{fmt(comment.createdAt)}</span>
                          </div>
                          {(user?.role === 'admin' || user?.id === comment.userId) && (
                            <button onClick={() => { deleteComment(comment.id); toast.success('Deleted'); }} className="text-gray-300 hover:text-red-500">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                        <p className="text-sm text-gray-700">{comment.content}</p>
                      </div>

                      {/* Replies */}
                      <div className="ml-4 mt-2 space-y-2">
                        {comment.replies.map(r => (
                          <div key={r.id} className="flex gap-2">
                            <img src={r.userAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(r.userName)}&background=e0e7ff&color=4f46e5`}
                              alt={r.userName} className="w-7 h-7 rounded-full flex-shrink-0 object-cover" />
                            <div className="bg-gray-50 rounded-lg border border-gray-100 p-2.5 flex-1">
                              <span className="font-semibold text-xs text-gray-900">{r.userName}</span>
                              <span className="text-xs text-gray-400 ml-2">{fmt(r.createdAt)}</span>
                              <p className="text-xs text-gray-600 mt-0.5">{r.content}</p>
                            </div>
                          </div>
                        ))}
                        {user && (
                          replyingTo === comment.id ? (
                            <div className="flex gap-2">
                              <input value={replyText} onChange={e => setReplyText(e.target.value)}
                                placeholder="Write a reply..."
                                className="flex-1 border border-gray-300 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-indigo-500" />
                              <button onClick={() => handleReply(comment.id)} className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700">Reply</button>
                              <button onClick={() => setReplyingTo(null)} className="text-xs text-gray-400 hover:text-gray-600">Cancel</button>
                            </div>
                          ) : (
                            <button onClick={() => setReplyingTo(comment.id)} className="flex items-center gap-1 text-xs text-gray-400 hover:text-indigo-600">
                              <ReplyIcon className="w-3 h-3" /> Reply
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notes Tab */}
          {activeTab === 'notes' && (
            <div className="pb-12">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Notes & Resources</h3>
              {course.notes.length === 0 ? (
                <p className="text-gray-400 text-sm">No notes available yet.</p>
              ) : (
                <div className="space-y-3">
                  {course.notes.map(note => (
                    <a key={note.id} href={note.driveLink} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-sm transition-all group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm group-hover:text-indigo-600">{note.title}</p>
                          <p className="text-xs text-gray-400">Google Drive</p>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-indigo-500" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Playlist Sidebar */}
      <div className="w-full lg:w-96 bg-white border-l border-gray-200 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-indigo-50">
          <h2 className="font-bold text-gray-900">{course.title}</h2>
          <div className="flex items-center gap-3 mt-1">
            <StarRating value={course.rating} readonly size="sm" />
            <span className="text-xs text-gray-500">{course.rating} ({course.ratingCount})</span>
          </div>
          <div className="mt-2 text-xs text-gray-500">{completedCount} / {course.videos.length} completed</div>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {course.videos.map((video, index) => {
            const isActive = video.id === activeVideoId;
            const isCompleted = user?.completedVideos.includes(video.id);
            return (
              <button key={video.id} onClick={() => setActiveVideoId(video.id)}
                className={`w-full text-left p-3 rounded-xl flex gap-3 transition-colors ${
                  isActive ? 'bg-indigo-50 border border-indigo-200' : 'hover:bg-gray-50 border border-transparent'
                }`}>
                <div className="flex-shrink-0 mt-0.5 w-5 flex items-center justify-center">
                  {isCompleted ? <CheckCircle className="w-5 h-5 text-green-500" />
                    : isActive ? <PlayCircle className="w-5 h-5 text-indigo-600" />
                    : <span className="text-xs font-medium text-gray-400">{index + 1}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium truncate ${isActive ? 'text-indigo-900' : 'text-gray-900'}`}>{video.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{video.duration}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
