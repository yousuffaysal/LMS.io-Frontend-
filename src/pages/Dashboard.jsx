import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Book, Users as UsersIcon, Award, Layout, LogOut, Settings } from 'lucide-react';
import DashboardStats from '../components/DashboardStats';

import { useState, useEffect } from 'react';
import api from '../services/api';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEnrollments = async () => {
            if (user?.role === 'student') {
                try {
                    const response = await api.get('/lms/my-enrollments/');
                    setEnrolledCourses(response.data);
                } catch (error) {
                    console.error("Failed to fetch enrollments", error);
                } finally {
                    setLoading(false);
                }
            } else {
                setLoading(false);
            }
        };

        fetchEnrollments();
    }, [user]);


    const navItems = [
        { icon: Layout, label: "Dashboard", active: true, path: "/dashboard" },
        { icon: Book, label: "My Courses", path: user?.role === 'instructor' ? "/my-courses" : "/courses" },
        { icon: UsersIcon, label: "Community", path: "/community" },
        { icon: Award, label: "Certificates", path: "/certificates" },
        { icon: Settings, label: "Settings", path: "/profile" },
    ];

    if (user?.role === 'admin') {
        navItems.push({ icon: Settings, label: "Manage System", path: "http://localhost:8000/admin/", external: true });
    }

    return (
        <div className="flex h-screen bg-background text-text overflow-hidden">
            {/* Sidebar */}
            <motion.aside
                initial={{ x: -100 }}
                animate={{ x: 0 }}
                className="w-64 glass-panel border-r border-white/10 flex flex-col p-6 z-20"
            >
                <div className="mb-10">
                    <h2 className="text-2xl font-display font-bold tracking-tighter">
                        LMS<span className="text-primary">.io</span>
                    </h2>
                </div>

                <nav className="flex-1 space-y-2">
                    {navItems.map((item, i) => (
                        <Link
                            to={item.path}
                            key={i}
                            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors ${item.active ? 'bg-white/10 text-white' : 'text-muted hover:bg-white/5 hover:text-white'}`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <button
                    onClick={logout}
                    className="flex items-center gap-3 p-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors mt-auto"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                </button>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto relative p-8">
                {/* Background Blobs */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />

                <header className="flex justify-between items-center mb-10 relative z-10">
                    <div>
                        <h1 className="text-3xl font-display font-bold">Dashboard</h1>
                        <p className="text-muted">Welcome back, {user?.username}!</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm font-bold text-white">{user?.username}</p>
                            <p className="text-xs text-primary uppercase tracking-wider">{user?.role}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary" />
                    </div>
                </header>

                {/* Stats Grid */}
                <DashboardStats />

                {/* Content Area */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="glass-panel rounded-2xl p-8 min-h-[400px] relative z-10"
                >
                    <h2 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">
                        {user?.role === 'instructor' ? 'Manage Your Courses' : 'Continue Learning'}
                    </h2>

                    <div className="flex flex-col gap-6">
                        {loading ? (
                            <div className="text-center text-muted">Loading courses...</div>
                        ) : enrolledCourses.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {enrolledCourses.map((enrollment) => (
                                    <Link key={enrollment.id} to={`/courses/${enrollment.course.id}`}>
                                        <motion.div
                                            whileHover={{ y: -5 }}
                                            className="bg-white/5 rounded-xl overflow-hidden hover:bg-white/10 transition-colors border border-white/10"
                                        >
                                            {enrollment.course.cover_image && (
                                                <img
                                                    src={enrollment.course.cover_image}
                                                    alt={enrollment.course.title}
                                                    className="w-full h-32 object-cover"
                                                />
                                            )}
                                            <div className="p-4">
                                                <h3 className="font-bold text-lg mb-2 line-clamp-1">{enrollment.course.title}</h3>
                                                <div className="flex justify-between items-center text-sm text-muted">
                                                    <span>{enrollment.course.category}</span>
                                                    <span className={`px-2 py-1 rounded text-xs ${enrollment.status === 'completed' ? 'bg-green-500/20 text-green-400' : 'bg-primary/20 text-primary'}`}>
                                                        {enrollment.status}
                                                    </span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-64 text-center text-muted">
                                <Book className="w-16 h-16 mb-4 opacity-20" />
                                <p className="text-lg">No courses found right now.</p>
                                <Link
                                    to={user?.role === 'instructor' ? '/create-course' : '/courses'}
                                    className="mt-4 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                                >
                                    {user?.role === 'instructor' ? 'Create New Course' : 'Browse Catalog'}
                                </Link>
                            </div>
                        )}
                    </div>
                </motion.div>
            </main>
        </div>
    );
};

export default Dashboard;
