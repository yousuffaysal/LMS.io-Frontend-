import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Users, Award } from 'lucide-react';

const Home = () => {
    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute inset-0 bg-background">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 rounded-full blur-[120px]" />
            </div>

            <nav className="relative z-10 p-6 flex justify-between items-center max-w-7xl mx-auto">
                <h1 className="text-2xl font-display font-bold text-white tracking-tighter">
                    LMS<span className="text-primary">.io</span>
                </h1>
                <div className="space-x-4">
                    <Link to="/login" className="text-sm font-medium hover:text-primary transition-colors">Login</Link>
                    <Link to="/register" className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-bold hover:bg-gray-200 transition-transform hover:scale-105">
                        Get Started
                    </Link>
                </div>
            </nav>

            <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl"
                >
                    <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight mb-8">
                        Master Your <br />
                        <span className="gradient-text">Future Skills</span>
                    </h1>
                    <p className="text-xl text-muted max-w-2xl mb-10 leading-relaxed">
                        An immersive learning experience designed for the next generation of creators.
                        Join thousands of students mastering their craft.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link to="/register" className="group bg-primary text-black px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 hover:bg-primary/90 transition-all">
                            Start Learning Now
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/courses" className="px-8 py-4 rounded-full font-medium text-lg border border-white/20 hover:bg-white/5 transition-all">
                            View Courses
                        </Link>
                    </div>
                </motion.div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-6 mt-32">
                    {[
                        { icon: BookOpen, title: "Curated Courses", desc: "Hand-picked content from industry experts." },
                        { icon: Users, title: "Community Driven", desc: "Learn alongside a vibrant community of peers." },
                        { icon: Award, title: "Certified Growth", desc: "Earn recognized certificates upon completion." }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            viewport={{ once: true }}
                            className="glass-panel p-8 rounded-2xl hover:border-primary/50 transition-colors"
                        >
                            <feature.icon className="w-10 h-10 text-primary mb-6" />
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-muted">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default Home;
