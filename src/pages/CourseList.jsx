import { useState, useEffect } from 'react';
import api from '../services/api';
import { motion } from 'framer-motion';
import { Search, BookOpen, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const CourseList = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await api.get('/lms/courses/');
                setCourses(response.data);
            } catch (error) {
                console.error("Failed to fetch courses", error);
            } finally {
                setLoading(false);
            }
        };

        const fetchCategories = async () => {
            try {
                const response = await api.get('/lms/categories/');
                setCategories(['All', ...response.data]);
            } catch (error) {
                console.error("Failed to fetch categories", error);
            }
        };

        fetchCourses();
        fetchCategories();
    }, []);

    const filteredCourses = courses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-background p-6 lg:p-10">
            <h1 className="text-4xl font-display font-bold mb-2">Explore Courses</h1>
            <p className="text-muted mb-8">Discover new skills and passions.</p>

            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-10">
                <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                    <input
                        type="text"
                        placeholder="Search courses..."
                        className="w-full bg-surface border border-white/10 rounded-full pl-12 pr-6 py-3 text-white focus:outline-none focus:border-primary/50"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCategory === category
                                    ? 'bg-primary text-black'
                                    : 'bg-surface border border-white/10 hover:border-white/30'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Course Grid */}
            {loading ? (
                <div className="text-white">Loading courses...</div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCourses.map((course, i) => (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="glass-panel rounded-2xl overflow-hidden hover:border-primary/50 transition-all group"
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
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 line-clamp-1">{course.title}</h3>
                                <p className="text-muted text-sm line-clamp-2 mb-4">{course.description}</p>

                                <div className="flex items-center gap-4 text-xs text-gray-400 mb-6">
                                    <div className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" />
                                        <span>4h 30m</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <User className="w-3 h-3" />
                                        <span>1.2k Students</span>
                                    </div>
                                </div>

                                <Link
                                    to={`/courses/${course.id}`}
                                    className="block w-full text-center bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg py-3 font-medium transition-colors"
                                >
                                    View Details
                                </Link>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
            {filteredCourses.length === 0 && !loading && (
                <div className="text-center py-20 text-muted">
                    No courses found matching your criteria.
                </div>
            )}
        </div>
    );
};

export default CourseList;
