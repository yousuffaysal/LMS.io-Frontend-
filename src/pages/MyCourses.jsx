import { useState, useEffect } from 'react';
import api from '../services/api';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MyCourses = () => {
    const { user } = useAuth();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            fetchMyCourses();
        }
    }, [user]);

    const fetchMyCourses = async () => {
        try {
            let response;
            if (user?.role === 'student') {
                response = await api.get('/lms/my-enrollments/');
                // Simplify structure for students
                setCourses(response.data.map(enrollment => ({
                    ...enrollment.course,
                    enrollment_id: enrollment.id,
                    status: enrollment.status,
                    enrolled_at: enrollment.enrolled_at
                })));
            } else {
                response = await api.get('/lms/courses/my_courses/');
                setCourses(response.data);
            }
        } catch (error) {
            console.error("Failed to fetch my courses", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (courseId) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            try {
                await api.delete(`/lms/courses/${courseId}/`);
                setCourses(courses.filter(c => c.id !== courseId));
            } catch (error) {
                console.error("Failed to delete course", error);
            }
        }
    };

    if (loading) return <div className="text-white p-8">Loading your courses...</div>;

    return (
        <div className="min-h-screen bg-background p-6 lg:p-10">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-4xl font-display font-bold mb-2">My Courses</h1>
                    <p className="text-muted">
                        {user?.role === 'student' ? 'Your learning journey.' : 'Manage your content and students.'}
                    </p>
                </div>
                {user?.role === 'instructor' && (
                    <Link
                        to="/create-course"
                        className="flex items-center gap-2 bg-primary text-black font-bold px-6 py-3 rounded-lg hover:bg-primary/90 transition-transform active:scale-95"
                    >
                        <Plus className="w-5 h-5" />
                        Create New Course
                    </Link>
                )}
            </div>

            {courses.length === 0 ? (
                <div className="text-center py-20 bg-surface rounded-2xl border border-white/5">
                    <BookOpen className="w-16 h-16 text-muted mx-auto mb-4 opacity-20" />
                    <p className="text-xl font-medium mb-2">
                        {user?.role === 'student' ? "You haven't enrolled in any courses yet." : "You haven't created any courses yet."}
                    </p>
                    <p className="text-muted mb-6">
                        {user?.role === 'student' ? "Browse the catalog to start learning!" : "Start sharing your knowledge today!"}
                    </p>
                    {user?.role === 'student' && (
                        <Link
                            to="/courses"
                            className="inline-block px-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                        >
                            Browse Catalog
                        </Link>
                    )}
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course, i) => (
                        <div key={course.id || i} className="relative group">
                            <Link to={`/courses/${course.id}`} className="block">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="glass-panel rounded-2xl overflow-hidden hover:border-primary/50 transition-all h-full flex flex-col"
                                >
                                    <div className="h-48 bg-gray-800 relative overflow-hidden">
                                        {course.cover_image ? (
                                            <img src={course.cover_image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                                                <BookOpen className="w-12 h-12 text-white/20" />
                                            </div>
                                        )}
                                        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                            {course.category}
                                        </div>
                                        {user?.role === 'student' && (
                                            <div className={`absolute top-4 right-4 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${course.status === 'completed' ? 'bg-green-500/80 text-white' : 'bg-primary/80 text-black'}`}>
                                                {course.status}
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-6 flex-1 flex flex-col">
                                        <h3 className="text-xl font-bold mb-2 line-clamp-1">{course.title}</h3>
                                        <p className="text-muted text-sm line-clamp-2 mb-6 flex-1">{course.description}</p>

                                        {user?.role === 'instructor' ? (
                                            <div className="flex gap-3 mt-auto">
                                                <button
                                                    className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg py-2 font-medium transition-colors text-sm"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        alert('Edit feature coming soon!');
                                                    }}
                                                >
                                                    <Edit className="w-4 h-4" />
                                                    Edit
                                                </button>
                                                <button
                                                    className="flex-1 flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded-lg py-2 font-medium transition-colors text-sm"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        handleDelete(course.id);
                                                    }}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                    Delete
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="mt-auto pt-4 border-t border-white/10">
                                                <span className="text-sm text-primary font-medium hover:underline">
                                                    Continue Learning &rarr;
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyCourses;
