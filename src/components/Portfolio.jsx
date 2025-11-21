import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    category: "Emergency Services",
    title: "Emergency Response Awareness",
    description: "High-impact cinematic reel highlighting emergency support and fast response.",
    tags: ["Video Production", "Ad Strategy", "Social Media"],
    embedUrl: "https://www.instagram.com/reel/DQMOMoYD5g-/embed"
  },
  {
    id: 2,
    category: "Emergency Services",
    title: "Emergency Subscription Promo",
    description: "Short-form promotional reel explaining emergency subscription benefits.",
    tags: ["Motion Graphics", "Content Strategy", "Reels"],
    embedUrl: "https://www.instagram.com/reel/DQwH_jlDz6h/embed"
  },
  {
    id: 3,
    category: "Education Marketing",
    title: "Education & Admissions Promo",
    description: "Student-focused reel designed to increase admission enquiries.",
    tags: ["Education Marketing", "Video Editing", "Campaign"],
    embedUrl: "https://www.instagram.com/reel/DKov3NmpmFp/embed"
  }
];

const Portfolio = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      {/* Section Header */}
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-pink-600 mb-4"
        >
          Our Portfolio
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-slate-400"
        >
          Real Projects. Real Results.
        </motion.p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ y: -10 }}
            className="group relative bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-300"
          >
            {/* Video Container */}
            <div className="relative aspect-[9/16] w-full overflow-hidden bg-slate-900">
              <iframe
                src={project.embedUrl}
                className="w-full h-full"
                frameBorder="0"
                scrolling="no"
                allowTransparency="true"
                allow="encrypted-media"
              ></iframe>

              {/* Category Badge */}
              <div className="absolute top-4 left-4 z-20 pointer-events-none">
                <span className="px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase bg-orange-500/90 backdrop-blur-md rounded-full shadow-lg">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs text-slate-300 bg-slate-700/50 border border-slate-600 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
