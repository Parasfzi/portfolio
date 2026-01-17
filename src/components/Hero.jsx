import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';

const Hero = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    };

    const item = {
        hidden: { y: 50, opacity: 0 },
        show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
    };

    return (
        <section className="min-h-[90vh] flex flex-col justify-center pt-24 pb-12">
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-4 md:space-y-6"
            >
                <div className="overflow-hidden">
                    <motion.h1
                        variants={item}
                        className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] text-white"
                    >
                        Designing
                    </motion.h1>
                </div>
                <div className="overflow-hidden">
                    <motion.h1
                        variants={item}
                        className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] text-gray-300"
                    >
                        Interfaces.
                    </motion.h1>
                </div>
                <div className="overflow-hidden pt-2 md:pt-4">
                    <motion.h1
                        variants={item}
                        className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] text-white"
                    >
                        Engineering
                    </motion.h1>
                </div>
                <div className="overflow-hidden">
                    <motion.h1
                        variants={item}
                        className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] text-gray-300"
                    >
                        Intelligence.
                    </motion.h1>
                </div>

                <motion.div
                    variants={item}
                    className="pt-12 md:pt-24 flex flex-col sm:flex-row items-start sm:items-center gap-8 md:gap-16"
                >
                    <div className="flex flex-col gap-2">
                        <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Role</span>
                        <span className="text-lg md:text-xl font-light">Frontend Engineer &<br />AI Developer</span>
                    </div>

                    <div className="flex flex-col gap-2">
                        <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Location</span>
                        <span className="text-lg md:text-xl font-light">Available for<br />Global Remote</span>
                    </div>

                    <div className="mt-8 sm:mt-0 sm:ml-auto">
                        <a href="#work" className="group flex items-center gap-2 text-xl font-medium border-b border-white pb-1 hover:text-gray-300 transition-colors">
                            View Selected Work
                            <ArrowDownRight className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
                        </a>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
