import { motion } from 'framer-motion';

const skills = [
    { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Next.js"] },
    { category: "Backend & AI", items: ["Python", "Node.js", "OpenAI API", "OpenCV", "Whisper"] },
    { category: "Tools", items: ["Git", "Vite", "Figma", "Docker", "VS Code"] }
];

const Skills = () => {
    return (
        <section className="py-24 border-t border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
                <div className="col-span-1 md:col-span-4">
                    <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">
                        03 / Expertise
                    </span>
                </div>

                <div className="col-span-1 md:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
                    {skills.map((group, idx) => (
                        <motion.div
                            key={group.category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                        >
                            <h3 className="text-white font-medium mb-6 border-b border-white/10 pb-2 inline-block">
                                {group.category}
                            </h3>
                            <ul className="space-y-3">
                                {group.items.map((item) => (
                                    <li key={item} className="text-gray-400 text-lg hover:text-white transition-colors cursor-default">
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
