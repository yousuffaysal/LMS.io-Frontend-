import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { motion } from 'framer-motion';
import { Clock, Users, Book, PlayCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await api.get(`/lms/courses/${id}/`);
                setCourse(response.data);
            } catch (error) {
                console.error("Failed to fetch course", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [id]);

    const handleEnroll = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        setEnrolling(true);
        try {
            await api.post(`/lms/courses/${id}/enroll/`);
            setMessage('Enrolled successfully!');
            setTimeout(() => navigate('/dashboard'), 1500);
        } catch (error) {
            if (error.response && error.response.status === 400) {
                setMessage('You are already enrolled in this course.');
            } else {
                setMessage('Failed to enroll. Please try again.');
            }
        } finally {
            setEnrolling(false);
        }
    };

    if (loading) return <div className="text-white p-8">Loading course details...</div>;
    if (!course) return <div className="text-white p-8">Course not found.</div>;

    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Hero Section */}
            <div className="relative h-[400px] w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
                {course.cover_image ? (
                    <img src={course.cover_image} alt={course.title} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                        <Book className="w-20 h-20 text-white/10" />
                    </div>
                )}
                <div className="absolute bottom-0 left-0 w-full z-20 p-8 lg:p-12 max-w-7xl mx-auto">
                    <div className="bg-primary/20 backdrop-blur-md px-3 py-1 rounded-full text-primary text-xs font-bold uppercase tracking-wider inline-block mb-4">
                        {course.category}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">{course.title}</h1>
                    <div className="flex items-center gap-6 text-sm text-gray-300">
                        <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            <span>By Instructor</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>Last updated: {new Date(course.created_at).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10 mt-8">
                {/* Main Content */}
                <div className="md:col-span-2 space-y-10">
                    <section>
                        <h2 className="text-2xl font-bold mb-4">About this course</h2>
                        <p className="text-muted leading-relaxed whitespace-pre-line">
                            {course.description}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-6">Course Content</h2>
                        <div className="space-y-3">
                            {/* Placeholder for lessons - normally this would come from API */}
                            {[1, 2, 3, 4].map((lesson, i) => (
                                <div key={i} className="flex items-center gap-4 p-4 bg-surface rounded-xl border border-white/5">
                                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold">
                                        {i + 1}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-medium">Lesson Title {lesson}</h4>
                                        <p className="text-xs text-muted">Video • 15 mins</p>
                                    </div>
                                    <PlayCircle className="w-5 h-5 text-gray-500" />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar */}
                <div className="relative">
                    <div className="glass-panel p-6 rounded-2xl sticky top-8">
                        {message && (
                            <div className={`p-3 rounded-lg mb-4 text-center text-sm ${message.includes('success') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                {message}
                            </div>
                        )}

                        <div className="text-3xl font-bold mb-2">Free</div>
                        <p className="text-sm text-muted mb-6">Full lifetime access</p>

                        <button
                            onClick={handleEnroll}
                            disabled={enrolling}
                            className="w-full bg-primary text-black font-bold py-4 rounded-xl hover:bg-primary/90 transition-transform active:scale-95 mb-6"
                        >
                            {enrolling ? 'Enrolling...' : 'Enroll Now'}
                        </button>

                        <div className="space-y-4 text-sm text-gray-300">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-4 h-4 text-primary" />
                                <span>Access on mobile and TV</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-4 h-4 text-primary" />
                                <span>Certificate of completion</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-4 h-4 text-primary" />
                                <span>Risk-free learning</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
