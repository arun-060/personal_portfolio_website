import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Linkedin, Github, Terminal } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = `Portfolio Contact from ${formData.name}`;
        const body = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'Not provided'}\n\nMessage:\n${formData.message}`;
        window.location.href = `mailto:arunkumargupta93226@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    return (
        <section id="contact" className="py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
            {/* Background Text */}
            <div className="absolute -bottom-10 -right-10 text-9xl font-black text-slate-200 dark:text-slate-800 select-none opacity-50 z-0 pointer-events-none">
                CONTACT
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <div>
                            <span className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-2 block">// Connect</span>
                            <h2 className="text-4xl font-black text-slate-900 dark:text-white">INITIALIZE_HANDSHAKE()</h2>
                            <p className="text-slate-600 dark:text-slate-400 mb-10 font-medium max-w-md">
                                Have a project that requires clean code or a complex problem that needs solving?
                                Ping me.
                            </p>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6 group">
                                <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 group-hover:border-blue-500 dark:group-hover:border-blue-500 transition-colors">
                                    <Mail size={24} className="text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Email Address</h4>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">arunkumargupta93226@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 group-hover:border-blue-500 dark:group-hover:border-blue-500 transition-colors">
                                    <Phone size={24} className="text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Phone Number</h4>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">+91 93226 94561</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 group-hover:border-blue-500 dark:group-hover:border-blue-500 transition-colors">
                                    <MapPin size={24} className="text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-1">Base Location</h4>
                                    <p className="text-lg font-bold text-slate-900 dark:text-white">Kherdi, Chiplun, Maharashtra</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Terminal-style Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <div className="bg-slate-900 p-1 rounded-sm shadow-2xl">
                            <div className="bg-slate-800 px-4 py-2 flex items-center gap-2 mb-0">
                                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                <div className="ml-4 text-xs text-slate-400 font-mono">user@visitor: ~/contact-form</div>
                            </div>
                            <form onSubmit={handleSubmit} className="bg-slate-950 p-8 space-y-6 font-mono">
                                <div>
                                    <label className="block text-xs font-bold text-blue-500 mb-2 uppercase tracking-wider">
                                        var name =
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-transparent border-b border-slate-700 text-white focus:outline-none focus:border-blue-500 py-2 transition-colors placeholder-slate-700 text-base"
                                        placeholder='"Your Name"'
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-blue-500 mb-2 uppercase tracking-wider">
                                        var email =
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-transparent border-b border-slate-700 text-white focus:outline-none focus:border-blue-500 py-2 transition-colors placeholder-slate-700 text-base"
                                        placeholder='"your@email.com"'
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-blue-500 mb-2 uppercase tracking-wider">
                                        const message =
                                    </label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows="4"
                                        className="w-full bg-slate-900/50 border border-slate-700 text-white focus:outline-none focus:border-blue-500 p-3 transition-colors placeholder-slate-700 text-base"
                                        placeholder='"Write your message here..."'
                                        required
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 text-white font-bold py-3 uppercase tracking-widest hover:bg-blue-500 transition-all text-sm flex items-center justify-center gap-2"
                                >
                                    Execute Send() <Terminal size={14} />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
