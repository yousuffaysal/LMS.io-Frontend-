import { useState } from 'react';
import api from '../services/api';
import { motion } from 'framer-motion';
import { Upload, BookOpen, Layers, Type } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CreateCourse = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        cover_image: null
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleFileChange = (e) => {
        setFormData({ ...formData, cover_image: e.target.files[0] });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('category', formData.category);
        if (formData.cover_image) {
            data.append('cover_image', formData.cover_image);
        }

        try {
            await api.post('/lms/courses/', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            navigate('/dashboard');
        } catch (err) {
            console.error("Failed to create course", err);
            setError('Failed to create course. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-background p-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px]" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel p-8 rounded-2xl w-full max-w-2xl relative z-10"
            >
                <h1 className="text-3xl font-display font-bold mb-2">Create New Course</h1>
                <p className="text-muted mb-8">Share your knowledge with the world.</p>

                {error && (
                    <div className="bg-red-500/10 text-red-500 p-3 rounded-lg mb-6">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Course Title</label>
                        <div className="flex items-center gap-3 bg-black/20 border border-white/10 rounded-lg p-3 text-white focus-within:border-primary/50 transition-colors">
                            <Type className="w-5 h-5 text-muted" />
                            <input
                                type="text"
                                name="title"
                                className="bg-transparent border-none outline-none w-full placeholder-gray-600"
                                placeholder="e.g., Advanced React Patterns"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
                        <div className="flex items-center gap-3 bg-black/20 border border-white/10 rounded-lg p-3 text-white focus-within:border-primary/50 transition-colors">
                            <Layers className="w-5 h-5 text-muted" />
                            <input
                                type="text"
                                name="category"
                                className="bg-transparent border-none outline-none w-full placeholder-gray-600"
                                placeholder="e.g., Web Development"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Description</label>
                        <textarea
                            name="description"
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary/50 min-h-[120px]"
                            placeholder="Describe what students will learn..."
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Cover Image</label>
                        <div className="border-2 border-dashed border-white/10 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer relative">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            <Upload className="w-8 h-8 text-muted mx-auto mb-2" />
                            <p className="text-sm text-gray-400">
                                {formData.cover_image ? formData.cover_image.name : "Click to upload cover image"}
                            </p>
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <button
                            type="button"
                            onClick={() => navigate('/dashboard')}
                            className="mr-4 px-6 py-3 rounded-lg text-white hover:bg-white/5 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-primary text-black font-bold px-8 py-3 rounded-lg hover:bg-primary/90 transition-transform active:scale-95 disabled:opacity-50"
                        >
                            {loading ? 'Creating...' : 'Create Course'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default CreateCourse;
