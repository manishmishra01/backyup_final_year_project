import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Homepage = () => {
    const navigate = useNavigate();
    const [scrollY, setScrollY] = useState(0);
    const [activeFeature, setActiveFeature] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const features = [
        {
            icon: "🤖",
            title: "AI-Powered",
            description: "Intelligent RAG system that learns and adapts to your needs"
        },
        {
            icon: "🔍",
            title: "Smart Search",
            description: "Find exactly what you need with advanced search capabilities"
        },
        {
            icon: "📚",
            title: "Knowledge Base",
            description: "Build and manage your comprehensive knowledge repository"
        },
        {
            icon: "⚡",
            title: "Real-time Processing",
            description: "Instant responses powered by advanced AI algorithms"
        }
    ];

    const testimonials = [
        {
            name: "Sarah Johnson",
            role: "CEO at TechCorp",
            text: "This RAG platform transformed our knowledge management completely!",
            avatar: "👩‍💼"
        },
        {
            name: "Michael Chen",
            role: "Product Manager",
            text: "Best solution we found for retrieval-augmented generation.",
            avatar: "👨‍💼"
        },
        {
            name: "Emily Davis",
            role: "Data Scientist",
            text: "Powerful, intuitive, and incredibly accurate results.",
            avatar: "👩‍🎨"
        }
    ];

    return (
        <div className="min-h-screen bg-black text-white overflow-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-cyan-900 opacity-60"></div>
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute top-40 right-1/4 w-96 h-96 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-pink-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            {/* Navigation */}
            <nav className="fixed top-0 w-full backdrop-blur-md bg-black/30 z-50 border-b border-purple-500/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate("/")}>
                            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg transform -rotate-45 flex items-center justify-center">
                                <span className="text-white font-bold text-lg rotate-45">R</span>
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">RAG Project</span>
                        </div>
                        <div className="hidden md:flex space-x-8">
                            <a href="#features" className="hover:text-purple-400 transition duration-300">Features</a>
                            <a href="#testimonials" className="hover:text-cyan-400 transition duration-300">Testimonials</a>
                            <a href="#about" className="hover:text-pink-400 transition duration-300">About</a>
                        </div>
                        <button 
                            onClick={() => navigate("/login")}
                            className="bg-gradient-to-r from-purple-600 to-cyan-600 px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition duration-300 transform hover:scale-105"
                        >
                            Login
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div className="space-y-8 animate-fade-in">
                            <div className="space-y-4">
                                <div className="inline-block px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-full text-purple-300 text-sm font-semibold animate-pulse">
                                    ✨ Next Generation RAG System
                                </div>
                                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                                    Retrieval <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Augmented Generation</span>
                                </h1>
                                <p className="text-xl text-gray-300 max-w-2xl">
                                    Experience the power of AI-driven knowledge retrieval and generation. Get accurate, contextual responses in seconds.
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button 
                                    onClick={() => navigate("/login")}
                                    className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-3 rounded-lg font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transition duration-300 transform hover:scale-105"
                                >
                                    Explore Now
                                </button>
                                <button className="border-2 border-cyan-500 px-8 py-3 rounded-lg font-semibold hover:bg-cyan-500/10 transition duration-300">
                                    Learn More
                                </button>
                            </div>
                            <div className="flex items-center space-x-8 text-sm text-gray-400">
                                <div>⚡ Ultra-fast processing</div>
                                <div>📊 High accuracy</div>
                                <div>🔒 Secure & Private</div>
                            </div>
                        </div>

                        {/* Right Visual */}
                        <div className="relative h-96 md:h-full">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-cyan-600/20 rounded-3xl transform rotate-3 blur-3xl"></div>
                            <div className="relative bg-gradient-to-br from-purple-900/40 to-cyan-900/40 border border-purple-500/30 rounded-3xl p-8 backdrop-blur-xl transform -rotate-2 hover:rotate-0 transition duration-500">
                                <div className="space-y-4">
                                    <div className="h-4 bg-gradient-to-r from-purple-500 to-cyan-500 rounded w-3/4 animate-pulse"></div>
                                    <div className="h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded w-full animate-pulse animation-delay-1000"></div>
                                    <div className="h-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded w-5/6 animate-pulse animation-delay-2000"></div>
                                    <div className="pt-4 space-y-2">
                                        <div className="flex space-x-2">
                                            <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                                            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce animation-delay-1000"></div>
                                            <div className="w-2 h-2 bg-pink-500 rounded-full animate-bounce animation-delay-2000"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16 animate-fade-in">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            Powerful <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Features</span>
                        </h2>
                        <p className="text-gray-400 text-lg">Everything you need for advanced retrieval and generation</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                onMouseEnter={() => setActiveFeature(index)}
                                className="group relative p-6 bg-gradient-to-br from-purple-900/20 to-cyan-900/20 border border-purple-500/30 rounded-2xl cursor-pointer hover:border-purple-500/60 transition duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-cyan-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300"></div>
                                <div className="relative space-y-4">
                                    <div className="text-5xl group-hover:scale-110 transition duration-300">{feature.icon}</div>
                                    <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                                    <p className="text-gray-400 group-hover:text-gray-300 transition duration-300">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16 animate-fade-in">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            What Users <span className="bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">Say</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className="p-8 bg-gradient-to-br from-purple-900/30 to-cyan-900/30 border border-purple-500/30 rounded-2xl hover:border-cyan-500/60 transition duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20"
                            >
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="text-4xl">{testimonial.avatar}</div>
                                    <div>
                                        <h4 className="font-bold text-white">{testimonial.name}</h4>
                                        <p className="text-sm text-gray-400">{testimonial.role}</p>
                                    </div>
                                </div>
                                <p className="text-gray-300 italic">"{testimonial.text}"</p>
                                <div className="flex mt-4 space-x-1">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className="text-yellow-400">★</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="relative p-12 bg-gradient-to-r from-purple-900/40 via-pink-900/40 to-cyan-900/40 border border-purple-500/30 rounded-3xl backdrop-blur-xl">
                        <div className="space-y-6">
                            <h2 className="text-4xl md:text-5xl font-bold">
                                About <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">RAG Project</span>
                            </h2>
                            <p className="text-lg text-gray-300 leading-relaxed">
                                Our RAG system combines the power of retrieval mechanisms with generative AI to provide accurate, contextual, and reliable responses. Built with cutting-edge technology, it's designed to understand complex queries and deliver precise information from your knowledge base in real-time.
                            </p>
                            <div className="grid md:grid-cols-3 gap-6 mt-8">
                                <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/30">
                                    <div className="text-3xl font-bold text-purple-400">99.9%</div>
                                    <p className="text-gray-400">Uptime</p>
                                </div>
                                <div className="p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                                    <div className="text-3xl font-bold text-cyan-400">50K+</div>
                                    <p className="text-gray-400">Users</p>
                                </div>
                                <div className="p-4 bg-pink-500/10 rounded-lg border border-pink-500/30">
                                    <div className="text-3xl font-bold text-pink-400">100%</div>
                                    <p className="text-gray-400">Accuracy</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-purple-500/20 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center text-gray-400">
                    <p>&copy; 2026 RAG Project. All rights reserved.</p>
                </div>
            </footer>

            {/* Animations */}
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes blob {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                }
                .animate-fade-in {
                    animation: fade-in 0.8s ease-in-out;
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-1000 {
                    animation-delay: 1s;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
            `}</style>
        </div>
    );
};

export default Homepage;