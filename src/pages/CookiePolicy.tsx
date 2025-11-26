import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/images/lgoo.png';

export default function CookiePolicy() {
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
                <h1 className="text-4xl font-bold text-[#343A40] mb-4">Cookie Policy</h1>
                <p className="text-sm text-[#343A40]/60 mb-8">Last updated: November 25, 2025</p>

                <div className="bg-white rounded-2xl shadow-sm p-8 space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">What Are Cookies?</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our platform.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">How We Use Cookies</h2>
                        <div className="space-y-6">
                            <div className="bg-green-50 border-l-4 border-[#2E8B57] p-6 rounded-r-lg">
                                <h3 className="font-bold text-[#343A40] mb-2">Essential Cookies</h3>
                                <p className="text-[#343A40]/70">
                                    These cookies are necessary for the website to function properly. They enable core functionality such as security, authentication, and accessibility.
                                </p>
                            </div>

                            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                                <h3 className="font-bold text-[#343A40] mb-2">Performance Cookies</h3>
                                <p className="text-[#343A40]/70">
                                    These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our service.
                                </p>
                            </div>

                            <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg">
                                <h3 className="font-bold text-[#343A40] mb-2">Functionality Cookies</h3>
                                <p className="text-[#343A40]/70">
                                    These cookies enable the website to remember choices you make (such as your dashboard preferences) and provide enhanced features.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">Third-Party Cookies</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            We may use third-party services that also set cookies on your device. These include analytics services that help us understand website usage patterns.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">Managing Cookies</h2>
                        <p className="text-[#343A40]/70 leading-relaxed mb-4">
                            You can control and manage cookies in various ways:
                        </p>
                        <ul className="list-disc list-inside text-[#343A40]/70 space-y-2 ml-4">
                            <li>Browser settings: Most browsers allow you to refuse or accept cookies</li>
                            <li>Delete cookies: You can delete all cookies that are already on your device</li>
                            <li>Blocking cookies: You can set your browser to prevent cookies from being set</li>
                        </ul>
                        <p className="text-[#343A40]/70 leading-relaxed mt-4">
                            Please note that blocking certain cookies may impact the functionality of our website.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">Cookie Duration</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            Some cookies are deleted when you close your browser (session cookies), while others remain on your device for a set period or until you delete them (persistent cookies).
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">Updates to This Policy</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            We may update this Cookie Policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated "Last updated" date.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-[#343A40] mb-4">Contact Us</h2>
                        <p className="text-[#343A40]/70 leading-relaxed">
                            If you have questions about our use of cookies, please contact us at:
                            <br />
                            <strong className="text-[#2E8B57]">contact@u4green-africa.com</strong>
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
