import { motion } from 'framer-motion';
import portrait from '../assets/portrait.jpg';

const About = () => {
    return (
        <section id="about" className="py-24 md:py-32 border-t border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
                <div className="col-span-1 md:col-span-4">
                    <span className="text-sm font-medium text-gray-500 uppercase tracking-widest sticky top-32">
                        01 / About
                    </span>
                </div>

                <div className="col-span-1 md:col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-12"
                    >
                        <p className="text-3xl md:text-5xl font-light leading-tight text-gray-300 text-balance">
                            I am a frontend engineer and AI developer obsessed with precision.
                            I don't just write code; I <span className="text-white font-medium">craft systems</span> that perform.
                        </p>

                        <p className="text-xl text-gray-400 max-w-2xl leading-relaxed">
                            With a background in both interface design and intelligent automation, I bridge the gap between creative visuals and functional logic.
                            My work focuses on scalable frontend architectures and real-time AI integration.
                        </p>

                        <div className="grid grid-cols-2 gap-8 pt-8">
                            <div>
                                <h3 className="text-white font-medium mb-4">Focus</h3>
                                <ul className="space-y-2 text-gray-400">
                                    <li>React & Architecture</li>
                                    <li>Motion & Interaction</li>
                                    <li>AI Integration</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-white font-medium mb-4">Experience</h3>
                                <ul className="space-y-2 text-gray-400">
                                    <li>System Automation</li>
                                    <li>Computer Vision</li>
                                    <li>Full-Stack Development</li>
                                </ul>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                        className="relative lg:pt-2"
                    >
                        <div className="relative">
                            <img
                                src={portrait}
                                alt="Paras Pawar Portrait"
                                className="w-full max-w-[400px] grayscale opacity-90 block"
                            />
                            {/* Gradient Blend to Black */}
                            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/80 to-transparent" />

                            {/* Subtle Editorial Line */}
                            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
