/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, ReactNode, useEffect, useState } from "react";
import { Cloud, Users, Globe, Zap, Menu, CheckCircle2, TrendingUp, Briefcase, Code2, ShieldCheck, Settings, LineChart, Database, Cpu, Brain, Layers, Share2, Atom, Github, Instagram, Linkedin, Activity, Signal } from "lucide-react";

const RevealHeading = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 60%"]
  });
  const clipPath = useTransform(scrollYProgress, [0, 1], ['polygon(0 0, 0 0, 0 100%, 0 100%)', 'polygon(0 0, 100% 0, 100% 100%, 0 100%)']);

  const headerClass = className.replace("mb-8", "");

  return (
    <div ref={ref} className="relative mb-8">
      <h2 className={`${headerClass} opacity-20 absolute inset-0`} aria-hidden="true">
        {children}
      </h2>
      <motion.h2 style={{ clipPath }} className={`${headerClass} relative`}>
        {children}
      </motion.h2>
    </div>
  );
};

const FloatingStats = () => {
  const [stats, setStats] = useState<{ id: number; x: number; y: number; delay: number; text: string; icon: ReactNode }[]>([]);

  useEffect(() => {
    const generateStats = () => {
      const texts = ["Latency: 12ms", "Uptime: 99.99%", "Nodes: 14,021", "Traffic: 1.2TB/s", "Requests: 8.4M/s", "Security: Locked"];
      const icons = [<Activity size={12} />, <Signal size={12} />, <Database size={12} />, <Zap size={12} />];

      const newStats = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100, // Random X position (0 to 100vw)
        y: Math.random() * 100, // Random starting Y
        delay: Math.random() * 10,
        text: texts[Math.floor(Math.random() * texts.length)],
        icon: icons[Math.floor(Math.random() * icons.length)]
      }));
      setStats(newStats);
    };
    generateStats();
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {stats.map((stat) => (
        <motion.div
          key={stat.id}
          initial={{ opacity: 0, y: stat.y + 100 }}
          animate={{ opacity: [0, 0.5, 0], y: stat.y - 100 }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: stat.delay,
            ease: "linear"
          }}
          className="absolute flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-[10px] text-white/40 font-mono tracking-widest whitespace-nowrap"
          style={{ left: `${stat.x}%`, top: `${stat.y}%` }}
        >
          {stat.icon}
          {stat.text}
        </motion.div>
      ))}
    </div>
  );
};

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Background video opacity: 80% at top, fades to 40% as we scroll away
  const videoOpacity = useTransform(scrollYProgress, [0, 1], [0.8, 0.4]);
  // Background video Y position: Parallax effect to stick around a bit longer
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const features = [
    "Scalability & Flexibility",
    "24/7 Monitoring",
    "Data Security",
    "Disaster Recovery",
    "Seamless Integration",
    "Cost Efficiency"
  ];

  const careerRoles = [
    { title: "Cloud Architect", icon: <Cloud size={20} />, desc: "Designing complex cloud infrastructures." },
    { title: "Cloud Engineer", icon: <Code2 size={20} />, desc: "Building and maintaining cloud systems." },
    { title: "Security Specialist", icon: <ShieldCheck size={20} />, desc: "Protecting cloud assets and data." },
    { title: "DevOps Engineer", icon: <Settings size={20} />, desc: "Bridging development and operations." },
    { title: "Cloud Consultant", icon: <LineChart size={20} />, desc: "Advising on cloud strategy." },
    { title: "Data Engineer", icon: <Database size={20} />, desc: "Managing large-scale data in the cloud." }
  ];

  const futureTrends = [
    { title: "Edge Computing", icon: <Cpu size={24} />, desc: "Processing data closer to the source for ultra-low latency.", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop" },
    { title: "AI & ML Integration", icon: <Brain size={24} />, desc: "Cloud-native AI services driving intelligent automation.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop" },
    { title: "Serverless Computing", icon: <Layers size={24} />, desc: "Focusing on code without managing underlying servers.", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop" },
    { title: "Multi-Cloud Strategy", icon: <Share2 size={24} />, desc: "Distributing workloads across multiple cloud providers.", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop" },
    { title: "Quantum Computing", icon: <Atom size={24} />, desc: "The next frontier of computational power in the cloud.", image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop" }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Cloud className="text-white" size={24} />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">CloudFlow</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
            <a href="#about" className="hover:text-white transition-colors">Overview</a>
            <a href="#careers" className="hover:text-white transition-colors">Careers</a>
            <a href="#future" className="hover:text-white transition-colors">Future</a>
            <a href="#rvu" className="hover:text-white transition-colors">RV University</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 text-white/60">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main ref={containerRef} className="relative pt-48 pb-20 px-6 overflow-hidden min-h-[90vh] flex items-center justify-center">
        {/* Background Video (Fixed and smoothly fading out based on scroll) */}
        <div className="fixed inset-0 z-0 w-full h-full overflow-hidden pointer-events-none">
          <motion.video
            autoPlay
            loop
            muted
            playsInline
            style={{ opacity: videoOpacity, y: videoY }}
            className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover"
          >
            <source src="/Futuristic_Cloud_Hero_Section_Animation.mp4" type="video/mp4" />
          </motion.video>
          {/* Gradient overlay to gently darken the video uniformly across all sections */}
          <div className="absolute inset-0 bg-[#050505]/60" />

          {/* Floating Data Streams */}
          <FloatingStats />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-8">
              <Cloud size={14} />
              Cloud Computing Presentation
            </div>

            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.85] tracking-tighter mb-8">
              HEAD IN THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                CLOUDS
              </span>
            </h1>

            <p className="text-lg md:text-2xl text-white/60 leading-relaxed mb-12 max-w-2xl mx-auto">
              Discover how cloud computing is reshaping the digital landscape, from scalable infrastructure to the future of global career opportunities.
            </p>

            {/* Stats Grid */}
            <div className="relative p-1 rounded-3xl bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 mb-12 max-w-xl mx-auto overflow-hidden group">
              <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors pointer-events-none" />
              {/* Animated scanning line */}
              <motion.div
                className="absolute inset-0 h-1 bg-white/20 blur-sm shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />

              <div className="relative grid grid-cols-2 gap-6 p-8 bg-[#050505]/95 backdrop-blur-xl rounded-[1.35rem]">
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-pulse" />
                  <span className="text-[8px] font-bold text-emerald-500 uppercase tracking-widest">Live Sync</span>
                </div>

                <div className="relative group/stat hover:-translate-y-1 transition-transform">
                  <div className="flex items-center justify-center gap-2 text-indigo-400 mb-2">
                    <Globe size={16} className="animate-pulse" />
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Active Region</span>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50 cursor-crosshair"
                  >
                    200+
                  </motion.div>
                  <div className="text-xs text-white/40 font-mono mt-1 group-hover/stat:text-indigo-400 transition-colors">Data Centers Online</div>
                </div>

                <div className="relative group/stat hover:-translate-y-1 transition-transform border-l border-white/10 pl-6">
                  <div className="flex items-center justify-center gap-2 text-purple-400 mb-2">
                    <Users size={16} className="animate-pulse" />
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">System Load</span>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-white/50 cursor-crosshair"
                  >
                    94%
                  </motion.div>
                  <div className="text-xs text-white/40 font-mono mt-1 group-hover/stat:text-purple-400 transition-colors">Enterprise Compute</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* About Section */}
      <section id="about" className="relative z-10 py-32 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] font-bold uppercase tracking-widest mb-6">
              Cloud Computing 101
            </div>
            <RevealHeading className="font-display text-5xl md:text-6xl font-bold leading-tight mb-8">
              What is <br />
              <span className="text-white/40">Cloud Computing?</span>
            </RevealHeading>
            <p className="text-lg text-white/50 leading-relaxed mb-12 max-w-xl">
              Cloud computing is the on-demand delivery of IT resources over the internet with pay-as-you-go pricing. Instead of buying, owning, and maintaining physical data centers and servers, you can access technology services, such as computing power, storage, and databases, on an as-needed basis from a cloud provider.
            </p>

            <div className="grid sm:grid-cols-2 gap-y-6 gap-x-12">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 group hover:translate-x-2 transition-transform cursor-default">
                  <div className="w-6 h-6 rounded-lg bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                    <CheckCircle2 size={14} className="text-indigo-400" />
                  </div>
                  <span className="text-sm font-medium text-white/80">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-[2.5rem] overflow-hidden border border-white/10 relative group">
              <img
                src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2070&auto=format&fit=crop"
                alt="Global Cloud Computing"
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 mix-blend-overlay" />
              <div className="absolute inset-0 bg-black/20" />

              {/* Floating UI element */}
              <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0">
                    <Globe size={24} className="text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Global Infrastructure</div>
                    <div className="text-xs text-white/40">Connected data centers worldwide</div>
                  </div>
                </div>
              </div>

            </div>


            {/* Background Glow */}
            <div className="absolute -z-10 -top-20 -right-20 w-80 h-80 bg-indigo-600/20 blur-[120px] rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="relative z-10 py-32 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-widest mb-6">
                <Briefcase size={12} />
                Career Opportunities
              </div>
              <RevealHeading className="font-display text-5xl md:text-6xl font-bold leading-tight mb-8">
                Build Your Future <br />
                <span className="text-white/40">In The Cloud</span>
              </RevealHeading>
              <p className="text-lg text-white/50 leading-relaxed max-w-xl">
                The cloud computing domain is expanding rapidly, with a massive global talent shortage. Organizations worldwide are shifting to cloud-native architectures, creating a high demand for skilled professionals in India and across the globe.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                  <div className="text-2xl font-bold mb-1">1M+</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Jobs in India (2026)</div>
                </div>
                <div className="p-6 bg-indigo-600/20 border border-indigo-500/20 rounded-2xl">
                  <div className="text-2xl font-bold mb-1">₹6-10L</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">India Fresher Salary</div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                  <div className="text-2xl font-bold mb-1">$85k+</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Global Fresher Avg</div>
                </div>
                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                  <div className="text-2xl font-bold mb-1">Top 3</div>
                  <div className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">Global Skill Demand</div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerRoles.map((role, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-2 shadow-lg hover:shadow-indigo-500/10 transition-all group cursor-default"
              >
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                  {role.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{role.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {role.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Section */}
      <section id="future" className="relative z-10 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-widest mb-6"
            >
              <Zap size={12} />
              The Next Frontier
            </motion.div>
            <RevealHeading className="font-display text-5xl md:text-7xl font-bold mb-8">
              The Future of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Cloud Computing</span>
            </RevealHeading>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-white/50 max-w-2xl mx-auto"
            >
              Cloud computing is not just a trend; it's the foundation of the next industrial revolution. Explore the technologies that will define the next decade.
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-5 gap-4">
            {futureTrends.map((trend, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative group h-[450px] rounded-3xl overflow-hidden border border-white/10 bg-white/5 flex flex-col justify-end hover:border-white/20 hover:-translate-y-2 shadow-lg hover:shadow-purple-500/10 transition-all cursor-pointer"
              >
                {/* Background Image */}
                <img
                  src={trend.image}
                  alt={trend.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute top-8 left-8 w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white/60 group-hover:text-white group-hover:bg-indigo-600 transition-all border border-white/10">
                  {trend.icon}
                </div>
                <div className="relative z-10 p-8">
                  <h3 className="text-xl font-bold mb-3">{trend.title}</h3>
                  <p className="text-xs text-white/40 leading-relaxed group-hover:text-white/80 transition-colors">
                    {trend.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* RV University Section */}
      <section id="rvu" className="relative z-10 py-32 px-6 bg-indigo-600/[0.03] border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-6">
                <Briefcase size={12} />
                The RVU Advantage
              </div>
              <RevealHeading className="font-display text-5xl md:text-6xl font-bold leading-tight mb-8">
                Master the Cloud at <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">RV University</span>
              </RevealHeading>
              <p className="text-lg text-white/50 leading-relaxed mb-8">
                Our curriculum is meticulously designed by expert faculty through deep research and field analysis, ensuring you are ready for the high-demand market cloud computing has to offer.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
                    <Zap size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">AWS Ready Curriculum</h4>
                    <p className="text-sm text-white/40">Comprehensive training for AWS Solutions Architect and Cloud Architect certifications.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Advanced Security & IAM</h4>
                    <p className="text-sm text-white/40">Deep dive into Cloud IAM protocols, security management, and governance.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-video rounded-[2rem] overflow-hidden border border-white/10 bg-black relative group">
                <img
                  src="https://i0.wp.com/sanver.com/wp-content/uploads/2024/01/aws-cloud-hosting-service.png?w=1200&ssl=1"
                  alt="AWS Server Room"
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/40 to-transparent mix-blend-multiply" />

                {/* Stylized AWS-like Logo Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                  <div className="w-[300px] h-[300px] border-[12px] border-orange-500 rounded-full flex items-center justify-center rotate-12">
                    <Cloud size={160} className="text-orange-500" />
                  </div>
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                  <div className="w-20 h-20 rounded-full bg-orange-500/20 backdrop-blur-md flex items-center justify-center mb-6 border border-orange-500/30 shadow-[0_0_30px_rgba(249,115,22,0.2)]">
                    <Cloud size={40} className="text-orange-500" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4 tracking-tight">Hands-on Lab Activities</h3>
                  <p className="text-white/90 text-sm max-w-sm font-medium leading-relaxed">
                    Get real-world experience with live AWS environments. We teach you how to migrate services, manage protocols, and deploy production-ready architectures.
                  </p>
                </div>
                {/* Decorative Terminal UI elements */}
                <div className="absolute top-4 left-4 flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
              </div>
              {/* Floating Stat */}
              <div className="absolute -bottom-6 -right-6 p-6 bg-orange-600 rounded-2xl shadow-2xl border border-orange-400/20">
                <div className="text-xs font-bold uppercase tracking-widest text-orange-100 mb-1">AWS Certified</div>
                <div className="text-2xl font-bold">Lab Ready</div>
              </div>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Cloud Migration", desc: "Learn the complexities of moving legacy systems to modern cloud infrastructures.", icon: <Share2 size={20} /> },
              { title: "IAM Protocols", desc: "Master Identity and Access Management for secure cloud operations.", icon: <ShieldCheck size={20} /> },
              { title: "Architectural Design", desc: "Design resilient, high-availability systems using AWS core services.", icon: <Layers size={20} /> }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-2 shadow-lg hover:shadow-indigo-500/10 transition-all group cursor-default"
              >
                <div className="text-indigo-400 mb-4">{item.icon}</div>
                <h4 className="font-bold mb-2">{item.title}</h4>
                <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <Cloud className="text-white" size={18} />
                </div>
                <span className="font-display font-bold text-lg tracking-tight">CloudFlow</span>
              </div>
              <p className="text-sm text-white/40 max-w-xs leading-relaxed">
                Empowering the next generation of cloud professionals with cutting-edge insights and industry-leading expertise.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-white/80">Resources</h4>
              <ul className="space-y-4 text-sm text-white/40">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Career Guide</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-white/80">Connect</h4>
              <div className="flex gap-4">
                <a href="https://www.instagram.com/ayushxanand/" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:scale-110 active:scale-95 transition-all">
                  <Instagram size={18} className="text-white/60" />
                </a>
                <a href="https://www.linkedin.com/in/ayush-anand-1264032b2/" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:scale-110 active:scale-95 transition-all">
                  <Linkedin size={18} className="text-white/60" />
                </a>
                <a href="https://github.com/havockalien" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:scale-110 active:scale-95 transition-all">
                  <Github size={18} className="text-white/60" />
                </a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4 text-[10px] font-medium uppercase tracking-widest text-white/20">
            <p>© 2026 CloudFlow Presentation. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white/40 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white/40 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Background Glow */}
      <div className="fixed top-0 right-0 -z-10 w-[800px] h-[800px] bg-indigo-600/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}
