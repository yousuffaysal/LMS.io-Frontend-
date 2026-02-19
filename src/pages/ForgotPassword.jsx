import { useState } from 'react';
import api from '../services/api';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/request-reset-email/', { email });
            setMessage('If an account exists, a password reset email has been sent.');
            setError('');
        } catch (err) {
            setError('Failed to send request. Please try again.');
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-background relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px]" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel p-10 rounded-2xl shadow-2xl w-full max-w-md relative z-10"
            >
                <h2 className="text-3xl font-display font-bold text-center mb-6">Reset Password</h2>

                {message && <div className="bg-green-500/10 text-green-500 p-3 rounded mb-4">{message}</div>}
                {error && <div className="bg-red-500/10 text-red-500 p-3 rounded mb-4">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                        <input
                            type="email"
                            className="w-full bg-black/20 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-primary/50 text-sm"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="w-full bg-primary text-black font-bold py-3.5 rounded-lg hover:bg-primary/90 transition-transform active:scale-95">
                        Send Reset Link
                    </button>
                </form>
                <div className="mt-6 text-center">
                    <Link to="/login" className="text-sm text-gray-400 hover:text-white transition-colors">Back to Login</Link>
                </div>
            </motion.div>
        </div>
    );
};

export default ForgotPassword;
