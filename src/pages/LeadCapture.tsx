import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/db';
import type { LeadSource } from '../services/db';
import { Building2, CheckCircle2, ChevronRight, Phone, User, Globe, MessageSquare } from 'lucide-react';

export const LeadCapture = () => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [source, setSource] = useState<LeadSource>('Website forms');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.addLead({ name, phone, source });
            setSuccess(true);
            setTimeout(() => navigate('/dashboard'), 2500);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md w-full text-center border border-slate-100 transform transition-all duration-500 scale-100">
                    <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 mb-3">Request Received</h2>
                    <p className="text-slate-600 mb-8 leading-relaxed">
                        Thank you for reaching out, <span className="font-semibold text-slate-800">{name}</span>! Our property experts will contact you shortly to help you find your perfect PG.
                    </p>
                    <div className="animate-pulse flex items-center justify-center gap-2 text-sm text-slate-500 font-medium">
                        Redirecting you to dashboard <ChevronRight className="w-4 h-4" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white flex flex-col md:flex-row">
            {/* Left Brand Panel */}
            <div className="md:w-5/12 bg-slate-900 text-white flex flex-col justify-between p-12 relative overflow-hidden">
                {/* Decorative background elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                    <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-indigo-600/20 blur-3xl mix-blend-screen" />
                    <div className="absolute bottom-[10%] -right-[20%] w-[80%] h-[80%] rounded-full bg-blue-600/20 blur-3xl mix-blend-screen" />
                </div>

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-16">
                        <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/30">
                            <Building2 className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight">Gharpayy</span>
                    </div>

                    <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
                        Find your perfect premium PG stay.
                    </h1>
                    <p className="text-lg text-slate-300 leading-relaxed max-w-md mb-12">
                        Join thousands of students and professionals who have found their ideal accommodations in Bangalore through our platform.
                    </p>

                    <div className="space-y-6">
                        <Feature icon={<CheckCircle2 className="w-5 h-5 text-indigo-400" />} text="Zero brokerage fees" />
                        <Feature icon={<CheckCircle2 className="w-5 h-5 text-indigo-400" />} text="Fully furnished premium rooms" />
                        <Feature icon={<CheckCircle2 className="w-5 h-5 text-indigo-400" />} text="24/7 dedicated support" />
                    </div>
                </div>

                <div className="relative z-10 text-sm text-slate-400 mt-12">
                    &copy; 2026 Gharpayy Accommodations. All rights reserved.
                </div>
            </div>

            {/* Right Form Panel */}
            <div className="md:w-7/12 bg-slate-50 flex items-center justify-center p-8 lg:p-12">
                <div className="max-w-md w-full">
                    <div className="mb-10 text-center md:text-left">
                        <h2 className="text-3xl font-bold text-slate-900 mb-3">Get in touch</h2>
                        <p className="text-slate-500">
                            Fill out the form below and our team will get back to you within 24 hours.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                        <div className="space-y-1.5">
                            <label className="block text-sm font-semibold text-slate-700">Full Name</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                    <User className="w-5 h-5" />
                                </div>
                                <input
                                    required
                                    type="text"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900 placeholder:text-slate-400 placeholder:font-normal"
                                    placeholder="Enter your full name"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="block text-sm font-semibold text-slate-700">Phone Number</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <input
                                    required
                                    type="tel"
                                    value={phone}
                                    onChange={e => setPhone(e.target.value)}
                                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900 placeholder:text-slate-400 placeholder:font-normal"
                                    placeholder="+91 98765 43210"
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="block text-sm font-semibold text-slate-700">How did you hear about us?</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                                    {source === 'Website forms' ? <Globe className="w-5 h-5" /> : source === 'WhatsApp' ? <Phone className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
                                </div>
                                <select
                                    value={source}
                                    onChange={e => setSource(e.target.value as LeadSource)}
                                    className="w-full pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium text-slate-900 appearance-none cursor-pointer"
                                >
                                    <option value="Website forms">Website Search</option>
                                    <option value="WhatsApp">WhatsApp Inquiry</option>
                                    <option value="Social media">Social Media (Instagram/FB)</option>
                                </select>
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
                                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full mt-6 bg-slate-900 hover:bg-indigo-600 text-white font-semibold py-3.5 px-4 rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none disabled:hover:bg-slate-900"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Processing...
                                </span>
                            ) : 'Request a Callback'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

const Feature = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
    <div className="flex items-center gap-3">
        {icon}
        <span className="text-slate-200 font-medium">{text}</span>
    </div>
);
