import { useState } from 'react';
import { Send, Instagram, Phone } from 'lucide-react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import clsx from 'clsx';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();
    const location = useLocation();

    useMotionValueEvent(scrollY, "change", (latest) => {
        setScrolled(latest > 50);
    });

    const navItems = [
        { name: 'main', path: '/' },
        { name: 'about', path: '/about' },
        { name: 'services', path: '/services' },
        { name: 'cases', path: '/cases' },
    ];

    return (
        <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none transition-all duration-300">
            <motion.nav
                layout
                initial={{
                    y: -100,
                    opacity: 0,
                    width: '100%',
                    borderRadius: '0px',
                    backgroundColor: 'rgba(0,0,0,0)',
                    backdropFilter: 'blur(0px)',
                    border: '1px solid rgba(255,255,255,0)',
                    overflow: 'hidden'
                }}
                animate={{
                    y: 0,
                    opacity: 1,
                    width: scrolled ? 'auto' : '100%',
                    borderRadius: scrolled ? '9999px' : '0px',
                    marginTop: scrolled ? '1.5rem' : '0rem',
                    padding: scrolled ? '0.5rem 1.5rem' : '1.5rem 2rem',
                    backgroundColor: scrolled ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0)',
                    backdropFilter: scrolled ? 'blur(16px)' : 'blur(0px)',
                    border: scrolled ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(255,255,255,0)',
                    overflow: 'hidden'
                }}
                transition={{ type: "spring", stiffness: 80, damping: 15, mass: 1 }}
                className={clsx(
                    "flex items-center justify-between pointer-events-auto",
                    scrolled ? "gap-12" : "gap-0"
                )}
            >
                {/* Logo */}
                <motion.div layout className="text-xl font-bold tracking-tight text-white uppercase font-sans whitespace-nowrap">
                    <Link to="/">
                        OCTO <span className="text-brand-pink">SMM</span>
                    </Link>
                </motion.div>

                {/* Links */}
                <motion.div layout className="hidden md:flex items-center gap-8 text-xs font-bold text-gray-300 uppercase tracking-widest whitespace-nowrap">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={clsx(
                                    "hover:text-white transition-all duration-300 relative group py-1",
                                    isActive ? "text-white" : ""
                                )}
                            >
                                {item.name}
                                {isActive && (
                                    <motion.span
                                        layoutId="nav-underline"
                                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-brand-pink"
                                    />
                                )}
                                <span className={clsx(
                                    "absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-pink transition-all group-hover:w-full",
                                    isActive ? "hidden" : "block"
                                )} />
                            </Link>
                        )
                    })}
                </motion.div>

                {/* Actions */}
                <motion.div layout className="flex items-center gap-3">
                    <motion.div
                        layout
                        className={clsx(
                            "flex items-center gap-2",
                            scrolled ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-auto"
                        )}
                        transition={{ duration: 0.3 }}
                    >
                        <a href="#" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black hover:bg-gray-200 transition-colors">
                            <Send size={14} className="-ml-[2px]" />
                        </a>
                        <a href="#" className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black hover:bg-gray-200 transition-colors">
                            <Instagram size={14} />
                        </a>
                    </motion.div>

                    <div className="flex items-center gap-3 bg-white rounded-full pl-5 pr-1 py-1 h-9 cursor-pointer hover:bg-gray-200 transition-colors group whitespace-nowrap">
                        <span className="text-black font-extrabold text-[10px] uppercase mr-1 tracking-widest">Contact</span>
                        <div className="w-7 h-7 rounded-full bg-brand-pink flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                            <Phone size={12} />
                        </div>
                    </div>
                </motion.div>
            </motion.nav>
        </div>
    );
};

export default Navbar;
