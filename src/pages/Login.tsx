import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Lock, User } from 'lucide-react';
import logo from '../assets/images/lgoo.png';
import { signIn as firebaseSignIn } from '../firebase/auth';
import { getUser } from '../firebase/firestore';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { setUserData } = useAuth();

    const handleLogin = async () => {
        if (!email || !password) {
            setError('Please enter both email and password');
            return;
        }

        setError('');
        setLoading(true);

        try {
            // Sign in with Firebase
            const userCredential = await firebaseSignIn(email, password);

            // Get user data from Firestore
            const userData = await getUser(userCredential.user.uid);

            if (!userData) {
                setError('User data not found');
                setLoading(false);
                return;
            }

            // Set user data in context
            setUserData(userData);

            // Navigate to appropriate dashboard based on user type
            if (userData.userType === 'mobile') {
                navigate('/dashboard/mobile');
            } else if (userData.userType === 'fixed') {
                navigate('/dashboard/fixed');
            } else {
                // If "both", default to fixed dashboard
                navigate('/dashboard/fixed');
            }
        } catch (err: any) {
            let errorMessage = 'Failed to sign in. Please try again.';

            if (err.message.includes('user-not-found') || err.message.includes('wrong-password')) {
                errorMessage = 'Invalid email or password';
            } else if (err.message.includes('too-many-requests')) {
                errorMessage = 'Too many failed attempts. Please try again later.';
            }

            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#F0FDF4] to-white flex items-center justify-center px-6">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <img src={logo} alt="U4GREEN Africa" className="h-16 w-auto" />
                    </div>
                    <h1 className="text-4xl font-bold text-[#343A40] mb-2">Welcome Back</h1>
                    <p className="text-[#343A40]/70">Sign in to access your dashboard</p>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <h2 className="text-2xl font-bold text-[#343A40] mb-6">Sign In</h2>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                            {error}
                        </div>
                    )}

                    <div className="space-y-4 mb-6">
                        <div>
                            <label className="block text-sm font-medium text-[#343A40] mb-2">
                                Email
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#343A40]/40" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20 outline-none transition-all"
                                    placeholder="your@email.com"
                                    disabled={loading}
                                    onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-[#343A40] mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#343A40]/40" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20 outline-none transition-all"
                                    placeholder="Enter your password"
                                    disabled={loading}
                                    onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                                />
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={handleLogin}
                        disabled={loading}
                        className="w-full bg-[#2E8B57] text-white py-4 rounded-lg hover:bg-[#3CB371] transition-all font-semibold mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Signing In...' : 'Sign In'}
                    </button>

                    <div className="text-center mb-6">
                        <a href="#" className="text-sm text-[#2E8B57] hover:underline">
                            Forgot Password?
                        </a>
                    </div>

                    <div className="text-center border-t border-gray-200 pt-6">
                        <p className="text-sm text-[#343A40]/70">
                            Don't have an account?{' '}
                            <a href="/signup" className="text-[#2E8B57] hover:underline font-semibold">
                                Sign Up
                            </a>
                        </p>
                    </div>

                    <div className="mt-4 text-center">
                        <a href="/" className="text-sm text-[#343A40]/60 hover:text-[#343A40]">
                            Back to Home
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
