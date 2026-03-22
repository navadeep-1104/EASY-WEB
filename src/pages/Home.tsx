
import { Link } from 'react-router-dom';
import { Code, MonitorPlay, Cpu, Database, ArrowRight, Star, Users, Video, BookOpen, MessageCircle, Zap, Award } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';

const CATEGORIES = [
  { name: 'Programming', icon: Code, color: 'from-blue-500 to-blue-600', light: 'bg-blue-50 text-blue-700', count: 5 },
  { name: 'Development', icon: MonitorPlay, color: 'from-green-500 to-emerald-600', light: 'bg-green-50 text-green-700', count: 5 },
  { name: 'Computer Science', icon: Database, color: 'from-purple-500 to-violet-600', light: 'bg-purple-50 text-purple-700', count: 5 },
  { name: 'Advanced Tech', icon: Cpu, color: 'from-orange-500 to-red-500', light: 'bg-orange-50 text-orange-700', count: 5 },
];

const STATS = [
  { icon: BookOpen, value: '20+', label: 'Expert Courses' },
  { icon: Video, value: '200+', label: 'Video Lessons' },
  { icon: Users, value: '10K+', label: 'Students' },
  { icon: Award, value: '4.7★', label: 'Avg Rating' },
];

export const Home = () => {
  const { courses } = useApp();
  const featured = [...courses].sort((a, b) => b.rating - a.rating).slice(0, 6);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 text-white py-24">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=1600&auto=format&fit=crop&q=20')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/90 to-purple-900/90" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-400/30 rounded-full px-4 py-1.5 mb-6 text-indigo-200 text-sm font-medium">
            <Zap className="w-4 h-4" /> Free access to all 20 courses
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Master Your Future with{' '}
            <span className="bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">EASY WEB</span>
          </h1>
          <p className="text-xl text-indigo-200 max-w-2xl mx-auto mb-10">
            Access world-class courses in Programming, Development, Computer Science, and Advanced Technologies — with AI-powered tutoring.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/courses">
              <Button size="lg" className="gap-2 bg-white text-indigo-700 hover:bg-indigo-50 shadow-xl shadow-indigo-900/30">
                Explore Courses <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="outline" className="gap-2 border-white/40 text-white hover:bg-white/10">
                Join for Free
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-gray-100">
            {STATS.map(stat => (
              <div key={stat.label} className="flex flex-col items-center py-8 px-4 gap-2">
                <stat.icon className="w-6 h-6 text-indigo-500" />
                <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
                <span className="text-sm text-gray-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">Browse by Category</h2>
            <p className="text-gray-500 mt-2">Find the perfect course for your learning path</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map(cat => (
              <Link key={cat.name} to={`/courses?category=${encodeURIComponent(cat.name)}`}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className={`bg-gradient-to-br ${cat.color} p-6 flex items-center justify-center`}>
                  <cat.icon className="w-10 h-10 text-white" />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 text-lg group-hover:text-indigo-600 transition-colors">{cat.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{cat.count} courses available</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Top Rated Courses</h2>
              <p className="text-gray-500 mt-1">Handpicked by our learners</p>
            </div>
            <Link to="/courses" className="hidden sm:flex items-center gap-1 text-indigo-600 hover:text-indigo-700 font-medium text-sm">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map(course => (
              <Link key={course.id} to={`/course/${course.id}`}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
                <div className="relative overflow-hidden h-48">
                  <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-xs font-bold px-2 py-1 rounded-full text-indigo-700">{course.category}</span>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 text-gray-800">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {course.rating}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-gray-900 mb-1 line-clamp-2 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1">{course.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-500">{course.instructor}</span>
                    <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded-full">{course.videos.length} videos</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI Tutor CTA */}
      <section className="py-16 bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-2xl mb-6">
            <MessageCircle className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Stuck? Ask Our AI Tutor</h2>
          <p className="text-indigo-200 mb-8 text-lg">Get instant answers to any programming question from our intelligent AI assistant.</p>
          <Link to="/chat">
            <Button size="lg" className="bg-white text-indigo-700 hover:bg-indigo-50 shadow-xl">
              Open AI Tutor <MessageCircle className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <BookOpen className="h-4 w-4 text-white" />
              </div>
              <span className="text-white font-bold text-lg">EASY WEB</span>
            </div>
            <p className="text-sm">© 2026 EASY WEB. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <Link to="/courses" className="hover:text-white transition-colors">Courses</Link>
              <Link to="/notes" className="hover:text-white transition-colors">Notes</Link>
              <Link to="/chat" className="hover:text-white transition-colors">AI Tutor</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
