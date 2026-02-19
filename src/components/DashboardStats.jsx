import { useState, useEffect } from 'react';
import api from '../services/api';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, GraduationCap, UserCheck, BookOpen, Layers } from 'lucide-react';

const DashboardStats = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/lms/dashboard/stats/');
                setStats(response.data);
            } catch (error) {
                console.error("Failed to fetch stats", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) return <div className="text-white">Loading stats...</div>;
    if (!stats) return null;

    const statItems = [
        { label: "Courses", value: stats.total_courses, icon: BookOpen, color: "bg-yellow-500", path: "/courses" },
        { label: "Enrollments", value: stats.total_enrollments, icon: Layers, color: "bg-red-500", path: "/my-courses" },
    ];

    if (stats.user_role === 'admin') {
        statItems.unshift(
            { label: "Total Users", value: stats.total_users, icon: Users, color: "bg-blue-500" },
            { label: "Students", value: stats.total_students, icon: GraduationCap, color: "bg-green-500" },
            { label: "Instructors", value: stats.total_instructors, icon: UserCheck, color: "bg-purple-500" }
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-10 relative z-10">
            {statItems.map((stat, i) => (
                <Link key={i} to={stat.path || '#'} className={!stat.path ? 'cursor-default' : 'cursor-pointer'}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-panel p-6 rounded-2xl h-full hover:bg-white/5 transition-colors"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-xl ${stat.color} text-white`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <span className="text-3xl font-bold font-display">{stat.value}</span>
                        </div>
                        <h3 className="text-muted font-medium">{stat.label}</h3>
                    </motion.div>
                </Link>
            ))}
        </div>
    );
};

export default DashboardStats;
