import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email is required';
    if (!password) newErrors.password = 'Password is required';
    if (email && !email.includes('@')) newErrors.email = 'Invalid email format';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Handle login logic here
      console.log('Login:', { email, password });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden flex items-center justify-center p-4">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-cyan-900 opacity-60"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-pink-600 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="w-full max-w-md">
        {/* Card Container */}
        <div className="relative group">
          {/* Glowing Border Effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse"></div>
          
          {/* Main Card */}
          <div className="relative bg-black/80 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30">
            {/* Header */}
            <div className="text-center mb-8 animate-fade-in">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl transform -rotate-45 flex items-center justify-center">
                  <span className="text-white font-bold text-2xl rotate-45">R</span>
                </div>
              </div>
              <h1 className="text-3xl font-bold mb-2">
                Welcome Back
              </h1>
              <p className="text-gray-400">Sign in to your RAG Project account</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6 animate-slide-up">
              {/* Email Input */}
              <div className="group">
                <label className="block text-sm font-semibold text-gray-300 mb-3">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3 bg-gray-900/50 border-2 rounded-lg transition duration-300 focus:outline-none ${
                      errors.email
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-purple-500/30 focus:border-purple-500 focus:bg-gray-900'
                    }`}
                  />
                  <div className="absolute right-4 top-3.5 text-xl">📧</div>
                </div>
                {errors.email && (
                  <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.email}</p>
                )}
              </div>

              {/* Password Input */}
              <div className="group">
                <div className="flex justify-between items-center mb-3">
                  <label className="block text-sm font-semibold text-gray-300">
                    Password
                  </label>
                  <a href="#" className="text-sm text-purple-400 hover:text-purple-300 transition">
                    Forgot?
                  </a>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`w-full px-4 py-3 bg-gray-900/50 border-2 rounded-lg transition duration-300 focus:outline-none ${
                      errors.password
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-purple-500/30 focus:border-purple-500 focus:bg-gray-900'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-3.5 text-xl hover:text-purple-400 transition"
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-400 text-sm mt-2 animate-pulse">{errors.password}</p>
                )}
              </div>

              {/* Remember Me */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  className="w-4 h-4 bg-gray-900 border-purple-500/30 rounded cursor-pointer"
                />
                <label htmlFor="remember" className="ml-2 text-sm text-gray-400 cursor-pointer hover:text-gray-300 transition">
                  Remember me
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold py-3 rounded-lg hover:shadow-2xl hover:shadow-purple-500/50 transition duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <span className="animate-spin">⌛</span>
                    <span>Signing in...</span>
                  </>
                ) : (
                  'Sign In'
                )}
              </button>

              {/* Divider */}
              <div className="flex items-center space-x-4">
                <div className="flex-1 h-px bg-gray-700"></div>
                <span className="text-gray-500 text-sm">or</span>
                <div className="flex-1 h-px bg-gray-700"></div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className="p-3 bg-gray-900/50 border border-gray-700 rounded-lg hover:border-purple-500/60 transition duration-300 transform hover:scale-105"
                >
                  <span className="text-xl">🔵</span>
                </button>
                <button
                  type="button"
                  className="p-3 bg-gray-900/50 border border-gray-700 rounded-lg hover:border-purple-500/60 transition duration-300 transform hover:scale-105"
                >
                  <span className="text-xl">🔴</span>
                </button>
              </div>
            </form>

            {/* Sign Up Link */}
            <div className="mt-8 text-center border-t border-gray-700 pt-6">
              <p className="text-gray-400">
                Don't have an account?{' '}
                <button
                  onClick={() => navigate('/signup')}
                  className="text-purple-400 font-semibold hover:text-cyan-400 transition duration-300 cursor-pointer"
                >
                  Sign up here
                </button>
              </p>
            </div>

            {/* Back to Home */}
            <div className="mt-4 text-center">
              <button
                onClick={() => navigate('/')}
                className="text-gray-500 hover:text-gray-300 transition duration-300 flex items-center justify-center space-x-2 mx-auto"
              >
                <span>←</span>
                <span>Back to home</span>
              </button>
            </div>
          </div>
        </div>

        {/* Security Info */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>🔒 Your data is secure and encrypted</p>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-in-out;
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }
        .animate-blob {
          animation: blob 7s infinite;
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

export default Login;