import React, { useRef, useLayoutEffect } from 'react';
import CanvasSequence from './CanvasSequence';
import { gsap } from 'gsap';

const Features = () => {
    const containerRef = useRef(null);
    const textContainerRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const items = textContainerRef.current.children;
            const lines = textContainerRef.current.querySelectorAll('.neon-line');
            const button = textContainerRef.current.querySelector('button');
            const svg = textContainerRef.current.querySelector('svg');

            // Filter items to exclude SVG and Button for the main stagger
            const textRefItems = Array.from(items).filter(item => item !== button && item !== svg);

            // Prepare lines for drawing
            lines.forEach(line => {
                const length = line.getTotalLength();
                gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
            });

            // Initial state for button
            gsap.set(button, { opacity: 0, scale: 0.8 });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top center",
                    end: "bottom bottom",
                    toggleActions: "play none none reverse",
                }
            });

            // 1. Animate Text Cards first
            tl.fromTo(textRefItems,
                { opacity: 0, x: -50, filter: "blur(10px)" },
                {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    stagger: 0.1, // Reduced stagger slightly
                    duration: 0.6
                }
            );

            // 2. Animate Button (Reveal faster, overlapping with end of text)
            tl.to(button, {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                ease: "back.out(1.7)"
            }, "-=0.3"); // Overlap with text animation

            // 3. Animate Neon Lines after text/button
            tl.to(lines, {
                strokeDashoffset: 0,
                duration: 0.6,
                ease: "power2.out",
                stagger: 0.1
            }, "<+=0.2"); // Start shortly after button starts
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="relative w-full h-[120vh] bg-black text-white">
            <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
                <CanvasSequence
                    folderPath="feature"
                    frameCount={80}
                    triggerRef={containerRef}
                    start="top bottom"
                    end="bottom bottom"
                    yOffset={0}
                />

                {/* New Layout: Center minimal feature list, large typography */}
                {/* New Layout: Title Top, Points Split */}
                <div ref={textContainerRef} className="absolute inset-0 z-10 w-full h-full pointer-events-none">
                    {/* Neon Lines SVG Overlay */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <defs>
                            <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
                                <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
                                <feMerge>
                                    <feMergeNode in="coloredBlur" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>
                        {/* Lines Left - Connecting cards to center */}
                        <path d="M 18 40 L 20 35 L 40 30" stroke="#ed1094ff" strokeWidth="0.3" fill="none" vectorEffect="scaling-stroke" filter="url(#neon-glow)" className="neon-line" />
                        <path d="M 18 55 L 30 49 L 36 45" stroke="#ed1094ff" strokeWidth="0.3" fill="none" vectorEffect="scaling-stroke" filter="url(#neon-glow)" className="neon-line" />
                        <path d="M 18 70 L 30 70 L 30 69" stroke="#ed1094ff" strokeWidth="0.3" fill="none" vectorEffect="scaling-stroke" filter="url(#neon-glow)" className="neon-line" />

                        {/* Lines Right - Connecting cards to center */}
                        <path d="M 82 40 L 70 40 L 60 45" stroke="#ed1094ff" strokeWidth="0.3" fill="none" vectorEffect="scaling-stroke" filter="url(#neon-glow)" className="neon-line" />
                        <path d="M 82 55 L 70 55 L 60 60" stroke="#ed1094ff" strokeWidth="0.3" fill="none" vectorEffect="scaling-stroke" filter="url(#neon-glow)" className="neon-line" />
                        <path d="M 82 70 L 70 70 L 60 75" stroke="#ed1094ff" strokeWidth="0.3" fill="none" vectorEffect="scaling-stroke" filter="url(#neon-glow)" className="neon-line" />
                    </svg>

                    {/* Title: Top Left */}
                    <h1 className="absolute top-2 left-8 md:left-24 text-6xl md:text-8xl font-black uppercase tracking-tighter text-white select-none opacity-0">
                        Features
                    </h1>

                    {/* Left Side Cards */}
                    <div className="absolute top-[35%] left-[5%] md:left-[5%] p-4 md:p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl flex items-center gap-4 max-w-xs opacity-0">
                        <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold">1</div>
                        <h3 className="text-lg md:text-xl font-bold text-white">Hot-Swappable</h3>
                    </div>

                    <div className="absolute top-[50%] left-[5%] md:left-[5%] p-4 md:p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl flex items-center gap-4 max-w-xs opacity-0">
                        <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold">2</div>
                        <h3 className="text-lg md:text-xl font-bold text-white">Customizable RGB</h3>
                    </div>

                    <div className="absolute top-[65%] left-[5%] md:left-[5%] p-4 md:p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl flex items-center gap-4 max-w-xs opacity-0">
                        <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold">3</div>
                        <h3 className="text-lg md:text-xl font-bold text-white">Dual-Layer PCB</h3>
                    </div>

                    {/* Right Side Cards */}
                    <div className="absolute top-[35%] right-[5%] md:right-[5%] p-4 md:p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl flex items-center gap-4 max-w-xs opacity-0">
                        <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold">4</div>
                        <h3 className="text-lg md:text-xl font-bold text-white">Sound Dampening</h3>
                    </div>

                    <div className="absolute top-[50%] right-[5%] md:right-[5%] p-4 md:p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl flex items-center gap-4 max-w-xs opacity-0">
                        <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold">5</div>
                        <h3 className="text-lg md:text-xl font-bold text-white">Gasket Mount</h3>
                    </div>

                    <div className="absolute top-[65%] right-[5%] md:right-[5%] p-4 md:p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl flex items-center gap-4 max-w-xs opacity-0">
                        <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-bold">6</div>
                        <h3 className="text-lg md:text-xl font-bold text-white">Aluminium Case</h3>
                    </div>

                    {/* CTA Button */}
                    <button className="absolute bottom-20 right-10 md:bottom-2 md:right-1 px-10 py-7 bg-[red] text-white font-bold uppercase tracking-widest hover:scale-105 transition-transform pointer-events-auto shadow-lg shadow-[#ed1094]/50 hover:shadow-[#ed1094]/80 ">
                        Get Yourself One
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Features;
