import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Section } from '../layout/Section';
import { resumeData } from '../../data/resume';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

export function Contact() {
    const formRef = useRef<HTMLFormElement>(null);

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formRef.current) return;

        emailjs
            .sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formRef.current,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            )
            .then(
                () => {
                    alert('Message sent successfully 🚀');
                    formRef.current?.reset();
                },
                (error) => {
                    console.error('EmailJS Error:', error);
                    alert('Failed to send message ❌');
                }
            );
    };

    return (
        <Section id="contact" className="min-h-[50vh] flex flex-col justify-center py-20">
            <div className="mb-12 text-center">
                <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-4 text-white">
                    Get In Touch
                </h2>
                <p className="text-zinc-400 max-w-xl mx-auto font-medium">
                    Have a project in mind? Let's build something awesome together.
                </p>
            </div>

            <div className="max-w-4xl mx-auto w-full px-4 grid md:grid-cols-2 gap-12 text-left">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div className="p-6 bg-zinc-900 border border-zinc-800">
                        <h3 className="text-xl font-bold text-white mb-6 uppercase">
                            Contact Details
                        </h3>

                        <div className="space-y-6">
                            <a
                                href={`mailto:${resumeData.personalInfo.email}`}
                                className="flex items-center gap-4 text-zinc-400 hover:text-indigo-400"
                            >
                                <Mail size={20} />
                                <span className="font-bold">
                                    {resumeData.personalInfo.email}
                                </span>
                            </a>

                            <a
                                href={`tel:${resumeData.personalInfo.phone}`}
                                className="flex items-center gap-4 text-zinc-400 hover:text-indigo-400"
                            >
                                <Phone size={20} />
                                <span className="font-bold">
                                    {resumeData.personalInfo.phone}
                                </span>
                            </a>

                            <div className="flex items-center gap-4 text-zinc-400">
                                <MapPin size={20} />
                                <span className="font-bold">
                                    {resumeData.personalInfo.location}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <a
                            href={resumeData.personalInfo.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 py-4 bg-zinc-900 border border-zinc-800 text-center text-zinc-400 hover:text-white"
                        >
                            <Linkedin className="inline mr-2" size={18} />
                            LinkedIn
                        </a>

                        <a
                            href={resumeData.personalInfo.github}
                            target="_blank"
                            rel="noreferrer"
                            className="flex-1 py-4 bg-zinc-900 border border-zinc-800 text-center text-zinc-400 hover:text-white"
                        >
                            <Github className="inline mr-2" size={18} />
                            GitHub
                        </a>
                    </div>
                </div>

                {/* Contact Form */}
                <form ref={formRef} onSubmit={sendEmail} className="space-y-6">
                    {/* REQUIRED for {{title}} */}
                    <input type="hidden" name="title" value="Portfolio Contact" />

                    <input
                        type="text"
                        name="name"
                        required
                        placeholder="YOUR NAME"
                        className="w-full bg-zinc-900 border-2 border-zinc-800 p-3 text-white"
                    />

                    <input
                        type="email"
                        name="email"
                        required
                        placeholder="YOUR EMAIL"
                        className="w-full bg-zinc-900 border-2 border-zinc-800 p-3 text-white"
                    />

                    <textarea
                        name="message"
                        rows={4}
                        required
                        placeholder="TELL ME ABOUT YOUR PROJECT..."
                        className="w-full bg-zinc-900 border-2 border-zinc-800 p-3 text-white resize-none"
                    />

                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white font-black py-4 uppercase hover:bg-indigo-500"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </Section>
    );
}
