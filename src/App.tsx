import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Search, 
  ShoppingCart, 
  User, 
  Star, 
  Clock, 
  Users, 
  ChevronRight,
  Play,
  CheckCircle,
  Layout,
  LogOut,
  ArrowLeft
} from 'lucide-react';
import { cn } from './lib/utils';
import { Course } from './types';

// --- Components ---

const Navbar = ({ userEmail, onLogout }: { userEmail: string | null, onLogout: () => void }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-indigo-600 p-1.5 rounded-lg group-hover:rotate-6 transition-transform">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-display font-bold text-slate-900 tracking-tight">Dear Mathematician</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Courses</Link>
            <Link to="/my-learning" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">My Learning</Link>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
              <Search className="w-5 h-5" />
            </button>
            {userEmail ? (
              <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                <div className="flex flex-col items-end">
                  <span className="text-xs font-medium text-slate-500">Welcome back</span>
                  <span className="text-sm font-semibold text-slate-900 truncate max-w-[120px]">{userEmail}</span>
                </div>
                <button 
                  onClick={onLogout}
                  className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-all"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all group"
    >
      <Link to={`/course/${course.id}`}>
        <div className="relative aspect-video overflow-hidden">
          <img 
            src={course.image} 
            alt={course.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-3 left-3">
            <span className="bg-white/90 backdrop-blur-sm text-indigo-600 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md shadow-sm">
              {course.category}
            </span>
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-lg font-display font-bold text-slate-900 leading-tight mb-2 group-hover:text-indigo-600 transition-colors">
            {course.title}
          </h3>
          <p className="text-sm text-slate-500 mb-4 line-clamp-2">{course.description}</p>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1 text-amber-500">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-bold text-slate-700">{course.rating}</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400">
              <Users className="w-4 h-4" />
              <span className="text-xs font-medium">{course.students.toLocaleString()} students</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <span className="text-xl font-bold text-slate-900">${course.price}</span>
            <div className="flex items-center text-indigo-600 font-semibold text-sm group/btn">
              View Details
              <ChevronRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

// --- Pages ---

const HomePage = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/courses')
      .then(res => res.json())
      .then(data => {
        setCourses(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-50 rounded-full blur-3xl opacity-50" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full mb-6 tracking-wide uppercase">
              Unlock Your Potential
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 mb-6 tracking-tight">
              Master the Language of <br />
              <span className="text-indigo-600">The Universe</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Join a community of mathematicians, engineers, and scientists. 
              From Calculus to Cryptography, learn from the world's leading academic minds.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                Browse All Courses
              </button>
              <button className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
                View Learning Path
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">Popular Courses</h2>
            <p className="text-slate-500">The most trending courses right now</p>
          </div>
          <div className="flex gap-2">
            {['All', 'Development', 'Design', 'Business'].map(cat => (
              <button key={cat} className="px-4 py-2 rounded-full text-sm font-semibold text-slate-600 hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-200 transition-all">
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-[400px] bg-slate-200 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const CourseDetailsPage = ({ userEmail }: { userEmail: string | null }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    fetch(`/api/courses/${id}`)
      .then(res => res.json())
      .then(data => {
        setCourse(data);
        setLoading(false);
      });

    if (userEmail) {
      fetch(`/api/my-courses?email=${userEmail}`)
        .then(res => res.json())
        .then(data => {
          if (data.some((c: Course) => c.id === Number(id))) {
            setIsEnrolled(true);
          }
        });
    }
  }, [id, userEmail]);

  const handleEnroll = async () => {
    if (!userEmail) {
      navigate('/login');
      return;
    }

    setEnrolling(true);
    try {
      const res = await fetch('/api/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail, courseId: id })
      });
      if (res.ok) {
        setIsEnrolled(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-20 text-center">Loading...</div>;
  if (!course) return <div className="max-w-7xl mx-auto px-4 py-20 text-center">Course not found</div>;

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2">
              <Link to="/" className="inline-flex items-center text-slate-400 hover:text-white mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Courses
              </Link>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
                {course.title}
              </h1>
              <p className="text-lg text-slate-300 mb-8 max-w-2xl">
                {course.description}
              </p>
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="flex items-center text-amber-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="ml-1 font-bold">{course.rating}</span>
                  </div>
                  <span className="text-slate-400">(4,230 ratings)</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Users className="w-4 h-4" />
                  <span>{course.students.toLocaleString()} students</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <User className="w-4 h-4" />
                  <span>Created by <span className="text-indigo-400 font-semibold">{course.instructor}</span></span>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 sticky top-24">
                <div className="relative aspect-video">
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group cursor-pointer">
                    <div className="bg-white/90 backdrop-blur-sm p-4 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-indigo-600 fill-current" />
                    </div>
                  </div>
                </div>
                <div className="p-8 text-slate-900">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-4xl font-bold">${course.price}</span>
                    <span className="text-slate-400 line-through text-lg">$199.99</span>
                    <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded">60% OFF</span>
                  </div>
                  
                  {isEnrolled ? (
                    <Link 
                      to="/my-learning" 
                      className="block w-full bg-emerald-600 text-white text-center py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
                    >
                      Go to Course
                    </Link>
                  ) : (
                    <button 
                      onClick={handleEnroll}
                      disabled={enrolling}
                      className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 disabled:opacity-50"
                    >
                      {enrolling ? 'Processing...' : 'Enroll Now'}
                    </button>
                  )}
                  
                  <p className="text-center text-xs text-slate-400 mt-4">30-Day Money-Back Guarantee</p>
                  
                  <div className="mt-8 space-y-4">
                    <h4 className="font-bold text-sm uppercase tracking-wider text-slate-500">This course includes:</h4>
                    <div className="space-y-3">
                      {[
                        '12.5 hours on-demand video',
                        'Full lifetime access',
                        'Access on mobile and TV',
                        'Certificate of completion'
                      ].map(item => (
                        <div key={item} className="flex items-center gap-3 text-sm text-slate-600">
                          <CheckCircle className="w-4 h-4 text-emerald-500" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="lg:w-2/3">
          <h2 className="text-2xl font-display font-bold mb-6">What you'll learn</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {[
              'Master the latest industry standards',
              'Build real-world projects for your portfolio',
              'Understand complex concepts with ease',
              'Get direct feedback from the instructor',
              'Join a community of 10,000+ learners',
              'Lifetime access to all future updates'
            ].map(item => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-indigo-500 mt-0.5 shrink-0" />
                <span className="text-slate-600">{item}</span>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-display font-bold mb-6">Course Content</h2>
          <div className="space-y-3">
            {[
              { title: 'Introduction & Setup', lessons: 5, duration: '45m' },
              { title: 'Foundations & Core Concepts', lessons: 12, duration: '2h 15m' },
              { title: 'Advanced Techniques', lessons: 8, duration: '1h 50m' },
              { title: 'Real-world Project Build', lessons: 15, duration: '4h 30m' },
              { title: 'Final Assessment & Certification', lessons: 3, duration: '1h' },
            ].map((section, idx) => (
              <div key={idx} className="border border-slate-200 rounded-xl p-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{section.title}</h4>
                    <p className="text-xs text-slate-500">{section.lessons} lessons • {section.duration}</p>
                  </div>
                </div>
                <Play className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const MyLearningPage = ({ userEmail }: { userEmail: string | null }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userEmail) {
      fetch(`/api/my-courses?email=${userEmail}`)
        .then(res => res.json())
        .then(data => {
          setCourses(data);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [userEmail]);

  if (!userEmail) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-100 max-w-md mx-auto">
          <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <User className="w-8 h-8 text-indigo-600" />
          </div>
          <h2 className="text-2xl font-display font-bold mb-4">Sign in to view your courses</h2>
          <p className="text-slate-500 mb-8">You need to be logged in to access your enrolled courses and learning progress.</p>
          <Link to="/login" className="block w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all">
            Sign In Now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-2">My Learning</h1>
          <p className="text-slate-500">Pick up where you left off</p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2].map(i => <div key={i} className="h-[300px] bg-slate-200 animate-pulse rounded-2xl" />)}
        </div>
      ) : courses.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
          <Layout className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">No courses yet</h3>
          <p className="text-slate-500 mb-6">You haven't enrolled in any courses yet. Start your learning journey today!</p>
          <Link to="/" className="inline-flex items-center text-indigo-600 font-bold hover:underline">
            Browse Courses <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map(course => (
            <motion.div 
              key={course.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm group"
            >
              <div className="relative aspect-video">
                <img src={course.image} alt={course.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-white text-slate-900 px-6 py-2 rounded-full font-bold flex items-center gap-2">
                    <Play className="w-4 h-4 fill-current" /> Resume
                  </button>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-slate-900 mb-4 line-clamp-1">{course.title}</h3>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-2">
                  <div className="bg-indigo-600 h-full w-1/3 rounded-full" />
                </div>
                <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <span>35% Complete</span>
                  <span>12 lessons left</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

const LoginPage = ({ onLogin }: { onLogin: (email: string) => void }) => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      onLogin(email);
      navigate('/');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-10 rounded-3xl shadow-2xl border border-slate-100 w-full max-w-md"
      >
        <div className="text-center mb-10">
          <div className="bg-indigo-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-200">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">Welcome Back</h2>
          <p className="text-slate-500">Enter your email to access your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="name@example.com"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-100 text-center">
          <p className="text-sm text-slate-500">
            Don't have an account? <button className="text-indigo-600 font-bold hover:underline">Create one</button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [userEmail, setUserEmail] = useState<string | null>(localStorage.getItem('userEmail'));

  const handleLogin = (email: string) => {
    setUserEmail(email);
    localStorage.setItem('userEmail', email);
  };

  const handleLogout = () => {
    setUserEmail(null);
    localStorage.removeItem('userEmail');
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar userEmail={userEmail} onLogout={handleLogout} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/course/:id" element={<CourseDetailsPage userEmail={userEmail} />} />
            <Route path="/my-learning" element={<MyLearningPage userEmail={userEmail} />} />
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          </Routes>
        </main>

        <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center gap-2 mb-6">
                  <div className="bg-indigo-600 p-1.5 rounded-lg">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-display font-bold text-white tracking-tight">Dear Mathematician</span>
                </div>
                <p className="max-w-sm leading-relaxed">
                  The world's leading platform for advanced mathematics and STEM education. 
                  Master the foundations of the modern world with expert-led curriculum.
                </p>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6">Platform</h4>
                <ul className="space-y-4 text-sm">
                  <li><Link to="/" className="hover:text-indigo-400 transition-colors">Browse Courses</Link></li>
                  <li><Link to="/my-learning" className="hover:text-indigo-400 transition-colors">My Learning</Link></li>
                  <li><button className="hover:text-indigo-400 transition-colors">Instructor Dashboard</button></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-6">Support</h4>
                <ul className="space-y-4 text-sm">
                  <li><button className="hover:text-indigo-400 transition-colors">Help Center</button></li>
                  <li><button className="hover:text-indigo-400 transition-colors">Terms of Service</button></li>
                  <li><button className="hover:text-indigo-400 transition-colors">Privacy Policy</button></li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
              <p>© 2026 Dear Mathematician Inc. All rights reserved.</p>
              <div className="flex gap-6">
                <button className="hover:text-white transition-colors">Twitter</button>
                <button className="hover:text-white transition-colors">LinkedIn</button>
                <button className="hover:text-white transition-colors">Instagram</button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
