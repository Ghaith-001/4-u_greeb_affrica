import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/lgoo.png';

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <Link to="/" className="flex items-center gap-3">
                            <img src={logo} alt="U4GREEN Africa" className="h-10 w-auto" />
                            <span className="text-xl font-bold text-[#343A40]">U4GREEN Africa</span>
                        </Link>
                        <Link to="/" className="flex items-center gap-2 text-[#2E8B57] hover:text-[#3CB371] transition-colors">
                            <ArrowLeft className="w-5 h-5" />
                            Back to Home
                        </Link>
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-6 py-16 max-w-4xl">
                <h1 className="text-4xl font-bold text-[#343A40] mb-4">Privacy Policy</h1>
                <p className="text-sm text-[#343A40]/60 mb-8">Last updated: November 25, 2025</p>

                <div className="bg-white rounded-2xl shadow-sm p-8 space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">1. Information We Collect</h2>
                        <p className="text-[#343A40]/70 leading-relaxed mb-4">
                            We collect information that you provide directly to us, including:
                        </p>
                        <ul className="list-disc list-inside text-[#343A40]/70 space-y-2 ml-4">
                            <li>Name, email address, and contact information</li>
                            <li>Organization details</li>
                            <li>Account credentials</li>
                            <li>Usage data and preferences</li>
                            <li>Environmental monitoring data from sensors</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">2. How We Use Your Information</h2>
                        <p className="text-[#343A40]/70 leading-relaxed mb-4">
                            We use the information we collect to:
                        </p>
                        <ul className="list-disc list-inside text-[#343A40]/70 space-y-2 ml-4">
                            <li>Provide, maintain, and improve our services</li>
                            <li>Process and complete transactions</li>
                            <li>Send you technical notices and support messages</li>
                            <li>Communicate about environmental alerts and updates</li>
                            <li>Monitor and analyze trends and usage</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">3. Information Sharing</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            We do not sell your personal information. We may share your information with third parties only in the following circumstances: with your consent, for external processing by trusted partners, for legal reasons, or in connection with a business transaction.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">4. Data Security</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            We implement appropriate technical and organizational measures to protect your personal information against unauthorized or unlawful processing, accidental loss, destruction, or damage.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">5. Your Rights</h2>
                        <p className="text-[#343A40]/70 leading-relaxed mb-4">
                            You have the right to:
                        </p>
                        <ul className="list-disc list-inside text-[#343A40]/70 space-y-2 ml-4">
                            <li>Access your personal information</li>
                            <li>Correct inaccurate data</li>
                            <li>Request deletion of your data</li>
                            <li>Object to processing of your data</li>
                            <li>Export your data</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">6. Data Retention</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this policy, unless a longer retention period is required by law.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">7. Contact Us</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            If you have questions about this Privacy Policy, please contact us at:
                            <br />
                            <strong className="text-[#2E8B57]">contact@u4green-africa.com</strong>
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
