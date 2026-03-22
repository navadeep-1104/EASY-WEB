import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Star, Search, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const CATEGORY_COLORS: Record<string, string> = {
  'Programming': 'bg-blue-100 text-blue-700',
  'Development': 'bg-green-100 text-green-700',
  'Computer Science': 'bg-purple-100 text-purple-700',
  'Advanced Tech': 'bg-orange-100 text-orange-700',
};

export const SearchResults = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('q') || '';
  const { courses } = useApp();

  const results = courses.filter(c =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.description.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase()) ||
    c.instructor.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Search className="w-6 h-6 text-indigo-500" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Search Results for "<span className="text-indigo-600">{query}</span>"
              </h1>
              <p className="text-gray-500 mt-1">{results.length} course{results.length !== 1 ? 's' : ''} found</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {results.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">No results found</h3>
            <p className="text-gray-500 mt-2 mb-6">Try searching for Python, JavaScript, React, DSA, Machine Learning etc.</p>
            <Link to="/courses" className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium">
              Browse all courses <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {results.map(course => (
              <Link key={course.id} to={`/course/${course.id}`}
                className="flex flex-col sm:flex-row gap-4 bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-md hover:border-indigo-200 transition-all group">
                <img src={course.thumbnail} alt={course.title} className="w-full sm:w-48 h-32 object-cover rounded-xl flex-shrink-0" />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${CATEGORY_COLORS[course.category] || 'bg-gray-100 text-gray-700'}`}>
                        {course.category}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors mb-1">{course.title}</h2>
                    <p className="text-gray-500 text-sm line-clamp-2">{course.description}</p>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium text-gray-700">{course.rating}</span>
                        <span className="text-xs text-gray-400">({course.ratingCount})</span>
                      </div>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-500">{course.instructor}</span>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-500">{course.videos.length} videos</span>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1 text-sm font-medium text-indigo-600 group-hover:gap-2 transition-all">
                      View Course <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
