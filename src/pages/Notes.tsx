import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, ExternalLink, Search, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CATEGORIES = ['All', 'Programming', 'Development', 'Computer Science', 'Advanced Tech'];

const CATEGORY_COLORS: Record<string, string> = {
  'Programming': 'from-blue-500 to-blue-600',
  'Development': 'from-green-500 to-emerald-600',
  'Computer Science': 'from-purple-500 to-violet-600',
  'Advanced Tech': 'from-orange-500 to-red-500',
};

export const Notes = () => {
  const { courses } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = courses.filter(c => {
    const matchCat = selectedCategory === 'All' || c.category === selectedCategory;
    const matchSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch && c.notes.length > 0;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-7 h-7" />
            <h1 className="text-3xl font-bold">Course Notes</h1>
          </div>
          <p className="text-indigo-200">Access study materials and notes for all courses via Google Drive</p>

          <div className="mt-6 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-300" />
            <input type="text" placeholder="Search notes by course..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-white/20 border border-white/30 rounded-lg text-white placeholder-indigo-300 focus:outline-none focus:ring-2 focus:ring-white/50" />
          </div>
        </div>
      </div>

      {/* Category tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto py-2">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-700">No notes found</h3>
            <p className="text-gray-400 mt-1">Try selecting a different category.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {filtered.map(course => (
              <div key={course.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Course header inside card */}
                <div className={`bg-gradient-to-r ${CATEGORY_COLORS[course.category] || 'from-gray-400 to-gray-500'} p-4 flex items-center justify-between`}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{course.title}</h3>
                      <p className="text-sm text-white/80">{course.category} • {course.instructor}</p>
                    </div>
                  </div>
                  <Link to={`/course/${course.id}`} className="text-xs bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg transition-colors">
                    View Course
                  </Link>
                </div>

                {/* Notes list */}
                <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {course.notes.map(note => (
                    <a key={note.id} href={note.driveLink} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 border border-gray-100 rounded-xl hover:border-indigo-300 hover:shadow-sm transition-all group">
                      <div className="w-9 h-9 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4 text-red-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate group-hover:text-indigo-600">{note.title}</p>
                        <p className="text-xs text-gray-400">Google Drive</p>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-gray-300 group-hover:text-indigo-500 flex-shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
