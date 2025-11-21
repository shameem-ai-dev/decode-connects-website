import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Video, Speaker, Lightbulb } from 'lucide-react';

export default function Studio() {
    return (
        <section className="relative w-full py-20 bg-slate-950 overflow-hidden" id="studio">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/studio.png"
                    alt="Acoustic Studio Floor"
                    className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/50 to-transparent" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-block px-4 py-1 rounded-full bg-orange-500/10 text-orange-400 text-sm font-semibold tracking-wider mb-4 border border-orange-500/20">
                            PREMIUM PRODUCTION SPACE
                        </span>
                        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
                            The Acoustic <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-600">
                                Studio Floor
                            </span>
                        </h2>
                        <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-xl">
                            Step into a world-class production environment designed for creators who demand excellence. Our fully acoustic-treated studio offers the perfect setting for high-end podcasts, video shoots, and audio recording.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-orange-500/30 transition-colors">
                                <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                                    <Speaker className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Soundproof</h4>
                                    <p className="text-sm text-slate-400">Professional acoustic treatment for crystal clear audio.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-orange-500/30 transition-colors">
                                <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                                    <Lightbulb className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Cinematic Lighting</h4>
                                    <p className="text-sm text-slate-400">Pre-installed RGB and key lighting setups.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-orange-500/30 transition-colors">
                                <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                                    <Mic className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">Podcast Ready</h4>
                                    <p className="text-sm text-slate-400">Plug-and-play setup for up to 4 speakers.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-900/50 backdrop-blur-sm border border-slate-800 hover:border-orange-500/30 transition-colors">
                                <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                                    <Video className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-1">4K Video Gear</h4>
                                    <p className="text-sm text-slate-400">High-end cameras available on request.</p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10">
                            <a
                                href="#contact"
                                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-gradient-to-r from-orange-500 to-pink-600 rounded-full hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-1"
                            >
                                Book the Studio
                            </a>
                        </div>
                    </motion.div>

                    {/* Visuals (Optional extra image or just spacing) */}
                    <div className="hidden lg:block relative h-[600px]">
                        {/* The background image does the heavy lifting here, but we could add floating elements or a secondary image if needed. 
                For now, we let the text breathe against the cinematic background. */}
                    </div>

                </div>
            </div>
        </section>
    );
}
