import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: "Aurora AI Assistant",
        description: "Custom AI voice assistant built for real-time interaction, automation, and intelligent command execution.",
        tech: ["Python", "OpenAI API", "Whisper", "Automation"],
        year: "2024"
    },
    {
        id: 2,
        title: "Gesture Control",
        description: "Real-time hand gesture recognition system for controlling system actions without physical input.",
        tech: ["Python", "OpenCV", "MediaPipe"],
        year: "2025"
    },
    {
        id: 3,
        title: "E-commerce Architecture",
        description: "High-performance, scalable frontend architecture for modern online commerce platforms.",
        tech: ["HTML", "CSS", "JavaScript"],
        year: "2024"
    },
    {
        id: 4,
        title: "Automation Utilities",
        description: "Suite of intelligent automation tools designed to streamline developer workflows.",
        tech: ["Python", "APIs", "Scripting"],
        year: "2025"
    }
];

const Work = () => {
    return (
        <section id="work" className="py-24">
            <div className="mb-16 md:mb-24">
                <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">
                    02 / Selected Work
                </span>
            </div>

            <div className="flex flex-col">
                {projects.map((project) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.6 }}
                        className="group relative border-t border-white/20 py-12 md:py-20 transition-all hover:bg-white/[0.02]"
                    >
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">

                            <div className="md:w-1/4">
                                <span className="text-sm font-mono text-gray-500 group-hover:text-white transition-colors">
                                    {project.year}
                                </span>
                            </div>

                            <div className="md:w-3/4 space-y-6">
                                <h3 className="text-4xl md:text-6xl font-semibold text-white group-hover:pl-4 transition-all duration-300">
                                    {project.title}
                                </h3>

                                <p className="text-lg md:text-xl text-gray-400 max-w-xl group-hover:text-gray-300 transition-colors">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-3 pt-4">
                                    {project.tech.map((t) => (
                                        <span key={t} className="px-3 py-1 text-xs border border-white/10 rounded-full text-gray-400 uppercase tracking-wide">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="absolute top-12 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
                                <ArrowUpRight className="w-12 h-12 text-white" />
                            </div>
                        </div>
                    </motion.div>
                ))}
                {/* Bottom border for the last item */}
                <div className="border-t border-white/20" />
            </div>
        </section>
    );
};

export default Work;

