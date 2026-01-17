import { motion } from 'framer-motion';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black overflow-x-hidden">
            <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12 py-6 mix-blend-difference">
                <a href="#" className="text-xl font-bold tracking-tighter">
                    Paras Pawar
                </a>
                <a href="#contact" className="text-sm font-medium uppercase tracking-widest hover:text-gray-300 transition-colors">
                    Contact
                </a>
            </nav>

            {/* Optional subtle noise or grid background could go here, keeping it clean for now */}
            <main className="w-full max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-24">
                {children}
            </main>

            {/* Scroll Progress? or just simple */}
        </div>
    );
};

export default Layout;
