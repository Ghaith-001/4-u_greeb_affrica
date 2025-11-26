import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/lgoo.png';

export default function TermsOfService() {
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
                <h1 className="text-4xl font-bold text-[#343A40] mb-4">Terms of Service</h1>
                <p className="text-sm text-[#343A40]/60 mb-8">Last updated: November 25, 2025</p>

                <div className="bg-white rounded-2xl shadow-sm p-8 space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">1. Acceptance of Terms</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            By accessing and using U4GREEN Africa's environmental monitoring platform, you accept and agree to be bound by the terms and provision of this agreement.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">2. Use License</h2>
                        <p className="text-[#343A40]/70 leading-relaxed mb-4">
                            Permission is granted to temporarily access the environmental data and monitoring services provided by U4GREEN Africa for personal or commercial use, subject to the following restrictions:
                        </p>
                        <ul className="list-disc list-inside text-[#343A40]/70 space-y-2 ml-4">
                            <li>You may not modify or copy the materials</li>
                            <li>You may not use the materials for any commercial purpose without written consent</li>
                            <li>You may not attempt to decompile or reverse engineer any software</li>
                            <li>You may not remove any copyright or proprietary notations</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">3. Data Accuracy</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            While we strive for accuracy in our environmental data, U4GREEN Africa makes no warranties regarding the completeness, reliability, or accuracy of the data provided. Users should use the data as a guide and not as the sole basis for critical decisions.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">4. User Accounts</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            Users are responsible for maintaining the confidentiality of their account credentials and for all activities that occur under their account. You must notify us immediately of any unauthorized use of your account.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">5. Service Modifications</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            U4GREEN Africa reserves the right to modify or discontinue the service at any time without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuance of the service.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">6. Limitation of Liability</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            In no event shall U4GREEN Africa or its suppliers be liable for any damages arising out of the use or inability to use the materials on our platform, even if authorized representative has been notified of the possibility of such damage.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">7. Contact Information</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            For questions about these Terms of Service, please contact us at:
                            <br />
                            <strong className="text-[#2E8B57]">contact@u4green-africa.com</strong>
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
