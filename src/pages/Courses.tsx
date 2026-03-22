import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Star, Search, Filter, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const CATEGORIES = ['All', 'Programming', 'Development', 'Computer Science', 'Advanced Tech'];

const CATEGORY_COLORS: Record<string, string> = {
  'Programming': 'bg-blue-100 text-blue-700',
  'Development': 'bg-green-100 text-green-700',
  'Computer Science': 'bg-purple-100 text-purple-700',
  'Advanced Tech': 'bg-orange-100 text-orange-700',
};

export const Courses = () => {
  const { courses } = useApp();
  const { user, enrollCourse } = useAuth();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initCategory = params.get('category') || 'All';

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initCategory);

  const filtered = courses.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCat = selectedCategory === 'All' || c.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const handleEnroll = (e: React.MouseEvent, courseId: string) => {
    e.preventDefault();
    if (!user) { toast.error('Please log in to enroll'); return; }
    enrollCourse(courseId);
    toast.success('Enrolled successfully! 🎉');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">All Courses</h1>
          <p className="text-gray-500 mt-1">Discover your next skill from our extensive catalog</p>

          {/* Search + Filter */}
          <div className="flex flex-col sm:flex-row gap-3 mt-5">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input type="text" placeholder="Search courses..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}
                className="pl-9 pr-8 py-2.5 border border-gray-300 rounded-lg bg-white text-sm appearance-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Category tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-sm text-gray-500 mb-6">{filtered.length} course{filtered.length !== 1 ? 's' : ''} found</p>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-medium text-gray-900">No courses found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(course => {
              const isEnrolled = user?.enrolledCourses.includes(course.id);
              return (
                <Link key={course.id} to={`/course/${course.id}`}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col group">
                  <div className="relative overflow-hidden h-40">
                    <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {course.rating}
                    </div>
                    {isEnrolled && (
                      <div className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">Enrolled</div>
                    )}
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full self-start mb-2 ${CATEGORY_COLORS[course.category] || 'bg-gray-100 text-gray-700'}`}>
                      {course.category}
                    </span>
                    <h3 className="font-bold text-gray-900 text-sm line-clamp-2 mb-1 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                    <p className="text-gray-500 text-xs mb-3 line-clamp-2 flex-1">{course.description}</p>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <span className="text-xs text-gray-500">{course.videos.length} videos</span>
                      <button onClick={e => handleEnroll(e, course.id)}
                        className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${
                          isEnrolled ? 'bg-green-100 text-green-700' : 'bg-indigo-600 text-white hover:bg-indigo-700'
                        }`}>
                        {isEnrolled ? '✓ Enrolled' : 'Enroll'}
                      </button>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
