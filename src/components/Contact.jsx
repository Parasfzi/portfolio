import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Instagram } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 border-t border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
                <div className="col-span-1 md:col-span-4">
                    <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">
                        04 / Contact
                    </span>
                </div>

                <div className="col-span-1 md:grid-cols-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="space-y-12"
                    >
                        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                            Let's build something<br />
                            <span className="text-gray-500">extraordinary.</span>
                        </h2>

                        <div className="flex flex-col gap-8">
                            <a href="mailto:pawarparas855@gmail.com" className="text-2xl md:text-3xl border-b border-white/20 pb-2 inline-block hover:text-gray-300 hover:border-white transition-all w-max">
                                pawarparas855@gmail.com
                            </a>

                            <div className="flex gap-6 pt-4">
                                <a href="https://github.com/Parasfzi" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all">
                                    <Github size={24} />
                                </a>
                                <a href="https://www.linkedin.com/in/paras-pawar-96665b262" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all">
                                    <Linkedin size={24} />
                                </a>
                                <a href="https://www.instagram.com/paraspawar.in" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all">
                                    <Instagram size={24} />
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <footer className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
                <p>&copy; {new Date().getFullYear()} Paras Pawar. All rights reserved.</p>
                <p>Designed & Engineered with precision.</p>
            </footer>
        </section>
    );
};

export default Contact;
