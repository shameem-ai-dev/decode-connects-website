import React from 'react';
import { motion } from 'framer-motion';
import {
  Palette,
  Video,
  Cpu,
  TrendingUp,
  Monitor,
  BarChart3,
  PenTool,
  Share2,
  Clapperboard
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Palette,
      title: 'Create',
      subtitle: 'Turning Ideas Into Powerful Visual Stories',
      description: "At Decode Connects, creativity is our heartbeat. We believe every brand has a unique story waiting to be told — and we bring that story to life through bold visuals, meaningful concepts, and modern design language. Whether it's branding, social media visuals, or campaign assets, our creative team ensures your brand stays memorable. We blend strategy with imagination, ensuring every design has purpose, identity, and impact. Let us help you stand out in a crowded digital world with visuals that speak louder than words."
    },
    {
      icon: Video,
      title: 'Captivate',
      subtitle: 'Crafting Content That Holds Attention',
      description: "In the attention economy, capturing and holding the viewer’s interest is everything. Our approach to content creation focuses on emotions, flow, and storytelling. From short-form reels to long-form ads, our content is built to stop the scroll. Decode Connects doesn’t just create visuals — we create moments that resonate with your audience and spark engagement across all platforms."
    },
    {
      icon: Cpu,
      title: 'Automate',
      subtitle: 'Smart Systems for Smarter Businesses',
      description: "Automation is no longer optional — it’s the future. We design intelligent marketing automation systems that reduce workload, increase efficiency, and allow brands to scale effortlessly. From automated WhatsApp chats and lead nurturing funnels to AI-powered customer support, Decode Connects builds systems that work 24/7 while you focus on growth. Let us help you replace repetitive tasks with smart, revenue-generating automation."
    },
    {
      icon: TrendingUp,
      title: 'SEO & SMM',
      subtitle: 'Be Seen. Be Heard. Be Remembered.',
      description: "Visibility is power. With our result-driven SEO and SMM strategies, we ensure your brand reaches the right audience at the right time. We analyse trends, create optimized content, track data, and continuously refine strategies to deliver real results — more traffic, better engagement, and higher conversions. Decode Connects positions your brand where it matters most: at the top."
    },
    {
      icon: Monitor,
      title: 'Web Design',
      subtitle: 'Websites That Convert, Not Just Look Good',
      description: "A website is your brand’s digital home, and first impressions matter. We craft responsive, fast, and aesthetically clean websites that not only look modern but also convert visitors into customers. From UX planning to visual design and backend development, every website we build is aligned with your business goals and brand identity. Decode Connects ensures your website becomes your strongest online asset."
    },
    {
      icon: BarChart3,
      title: 'Google Ads',
      subtitle: 'Maximum ROI, Minimum Waste',
      description: "Google Ads done right can scale your business faster than any other platform. Our certified team builds high-performing ad campaigns that focus on intent-based targeting, keyword optimization, and continuous A/B testing. We minimize wastage and maximize results, giving your brand the visibility and conversions it deserves. With Decode Connects, every rupee you spend works harder for you."
    },
    {
      icon: PenTool,
      title: 'Content Creation',
      subtitle: 'Words That Influence & Inspire',
      description: "Great content is more than just text — it’s strategy, psychology, and storytelling. We create high-quality website content, ad copy, social media content, and scripts that represent your brand’s voice and connect deeply with your audience. Whether your goal is to inform, inspire, or convert, our content delivers clarity and impact. Decode Connects turns ideas into engaging narratives that drive action."
    },
    {
      icon: Share2,
      title: 'Reels & Influencer Marketing',
      subtitle: 'Where Trends Meet Strategy',
      description: "Reels are the heartbeat of modern marketing — quick, catchy, and ultra-effective. We produce high-quality, trendy reels that help brands increase reach, engagement, and virality. Along with that, our influencer network ensures your brand reaches relevant, active audiences. Decode Connects combines creativity + strategy to put your brand at the center of conversations."
    },
    {
      icon: Clapperboard,
      title: 'Cinematic Ad Production',
      subtitle: 'Premium Ads for Premium Brands',
      description: "Your brand deserves more than basic advertisement — it deserves a cinematic experience. Our video production team creates stunning, movie-like commercials with high-end visuals, emotional storytelling, and professional-grade editing. Whether it’s a 30-second promotional film or a 1-minute Instagram cinematic reel, our production quality sets your brand apart from the rest. Decode Connects makes your brand look world-class."
    }
  ];

  return (
    <section id="services" className="max-w-7xl mx-auto py-20 px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-pink-500 mb-4">
          Our Services
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Comprehensive digital solutions tailored to elevate your brand.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="group p-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700 hover:border-orange-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10"
          >
            <div className="mb-6 w-14 h-14 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center group-hover:border-orange-500/50 transition-colors">
              <service.icon className="w-7 h-7 text-slate-400 group-hover:text-orange-500 transition-colors" strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
              {service.title}
            </h3>
            <h4 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">
              {service.subtitle}
            </h4>
            <p className="text-slate-300 leading-relaxed text-sm">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
