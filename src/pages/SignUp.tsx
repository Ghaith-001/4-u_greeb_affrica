import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, Mail, Phone, Building } from 'lucide-react';
import logo from '../assets/images/lgoo.png';
import { signUp as firebaseSignUp } from '../firebase/auth';
import { createUser } from '../firebase/firestore';

export default function SignUp() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        organization: '',
        password: '',
        confirmPassword: '',
        userType: 'fixed' as 'mobile' | 'fixed' | 'both',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match!');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            // Create Firebase user
            const userCredential = await firebaseSignUp(formData.email, formData.password);

            // Create user document in Firestore
            await createUser(userCredential.user.uid, {
                email: formData.email,
                fullName: formData.fullName,
                phone: formData.phone,
                organization: formData.organization,
                userType: formData.userType,
            });

            alert('Account created successfully! Redirecting to login...');
            navigate('/login');
        } catch (err: any) {
            let errorMessage = 'Failed to create account. Please try again.';

            if (err.message.includes('email-already-in-use')) {
                errorMessage = 'This email is already registered.';
            } else if (err.message.includes('invalid-email')) {
                errorMessage = 'Invalid email address.';
            } else if (err.message.includes('weak-password')) {
                errorMessage = 'Password is too weak.';
            }

            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#F0FDF4] to-white flex items-center justify-center px-6 py-12">
            <div className="w-full max-w-2xl">
                <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <img src={logo} alt="U4GREEN Africa" className="h-16 w-auto" />
                    </div>
                    <h1 className="text-4xl font-bold text-[#343A40] mb-2">Create Account</h1>
                    <p className="text-[#343A40]/70">Join U4GREEN Africa for environmental monitoring</p>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-8">
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                            {/* Full Name */}
                            <div>
                                <label className="block text-sm font-medium text-[#343A40] mb-2">
                                    Full Name *
                                </label>
                                <div className="relative">
                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#343A40]/40" />
                                    <input
                                        type="text"
                                        value={formData.fullName}
                                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20 outline-none transition-all"
                                        placeholder="John Doe"
                                        required
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-[#343A40] mb-2">
                                    Email Address *
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#343A40]/40" />
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20 outline-none transition-all"
                                        placeholder="john@example.com"
                                        required
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block text-sm font-medium text-[#343A40] mb-2">
                                    Phone Number
                                </label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#343A40]/40" />
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20 outline-none transition-all"
                                        placeholder="+216 XX XXX XXX"
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            {/* Organization */}
                            <div>
                                <label className="block text-sm font-medium text-[#343A40] mb-2">
                                    Organization
                                </label>
                                <div className="relative">
                                    <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#343A40]/40" />
                                    <input
                                        type="text"
                                        value={formData.organization}
                                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20 outline-none transition-all"
                                        placeholder="Your company"
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-sm font-medium text-[#343A40] mb-2">
                                    Password *
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#343A40]/40" />
                                    <input
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20 outline-none transition-all"
                                        placeholder="••••••••"
                                        required
                                        minLength={6}
                                        disabled={loading}
                                    />
                                </div>
                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label className="block text-sm font-medium text-[#343A40] mb-2">
                                    Confirm Password *
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#343A40]/40" />
                                    <input
                                        type="password"
                                        value={formData.confirmPassword}
                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-[#2E8B57] focus:ring-2 focus:ring-[#2E8B57]/20 outline-none transition-all"
                                        placeholder="••••••••"
                                        required
                                        minLength={6}
                                        disabled={loading}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* User Type Selection */}
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-[#343A40] mb-3">
                                Dashboard Access Type *
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, userType: 'fixed' })}
                                    className={`p-4 rounded-lg border-2 transition-all ${formData.userType === 'fixed'
                                            ? 'border-[#2E8B57] bg-[#2E8B57]/5'
                                            : 'border-gray-200 hover:border-[#2E8B57]/50'
                                        }`}
                                    disabled={loading}
                                >
                                    <div className="font-semibold text-[#343A40]">Fixed Stations</div>
                                    <div className="text-sm text-[#343A40]/60">Monitoring stations</div>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, userType: 'mobile' })}
                                    className={`p-4 rounded-lg border-2 transition-all ${formData.userType === 'mobile'
                                            ? 'border-[#2E8B57] bg-[#2E8B57]/5'
                                            : 'border-gray-200 hover:border-[#2E8B57]/50'
                                        }`}
                                    disabled={loading}
                                >
                                    <div className="font-semibold text-[#343A40]">Mobile Sensors</div>
                                    <div className="text-sm text-[#343A40]/60">Vehicle sensors</div>
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#2E8B57] text-white py-4 rounded-lg hover:bg-[#3CB371] transition-all font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>

                        <div className="mt-6 text-center">
                            <p className="text-sm text-[#343A40]/70">
                                Already have an account?{' '}
                                <a href="/login" className="text-[#2E8B57] hover:underline font-semibold">
                                    Sign In
                                </a>
                            </p>
                        </div>

                        <div className="mt-4 text-center">
                            <a href="/" className="text-sm text-[#343A40]/60 hover:text-[#343A40]">
                                Back to Home
                            </a>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
