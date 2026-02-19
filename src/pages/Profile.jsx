import { useState, useEffect } from 'react';
import api from '../services/api';
import { motion } from 'framer-motion';
import { User, Mail, Save } from 'lucide-react';

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/auth/profile/');
                setProfile(response.data);
            } catch (error) {
                console.error("Failed to fetch profile", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put('/auth/profile/', profile);
            setMessage('Profile updated successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Failed to update profile.');
        }
    };

    if (loading) return <div className="text-white p-8">Loading profile...</div>;

    return (
        <div className="flex justify-center items-center min-h-screen bg-background p-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px]" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel p-8 rounded-2xl w-full max-w-2xl relative z-10"
            >
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold text-black">
                        {profile?.user?.username?.[0]?.toUpperCase()}
                    </div>
                    <div>
                        <h1 className="text-3xl font-display font-bold">Edit Profile</h1>
                        <p className="text-muted">Update your personal information</p>
                    </div>
                </div>

                {message && (
                    <div className={`p-4 rounded-lg mb-6 ${message.includes('success') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Username (Read-only)</label>
                            <div className="flex items-center gap-3 bg-black/20 border border-white/10 rounded-lg p-3 text-muted">
                                <User className="w-5 h-5" />
                                <span>{profile?.user?.username}</span>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">Email (Read-only)</label>
                            <div className="flex items-center gap-3 bg-black/20 border border-white/10 rounded-lg p-3 text-muted">
                                <Mail className="w-5 h-5" />
                                <span>{profile?.user?.email}</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Bio</label>
                        <textarea
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary/50 min-h-[120px]"
                            value={profile?.bio || ''}
                            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                            placeholder="Tell us about yourself..."
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="submit" className="flex items-center gap-2 bg-primary text-black font-bold px-8 py-3 rounded-lg hover:bg-primary/90 transition-transform active:scale-95">
                            <Save className="w-5 h-5" />
                            Save Changes
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Profile;
