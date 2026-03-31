import React, { useRef, useEffect } from 'react';
import CanvasSequence from './CanvasSequence';
import { gsap } from 'gsap';

const Hero = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // Initial state for text
            gsap.set(textRef.current, { opacity: 0, y: 100 });

            // Animation Sequence
            tl.to(textRef.current, {
                opacity: 1,
                y: 0,
                duration: 3.5,
                ease: "power4.out",
                delay: 0.2
            })
                // Animate the canvas/photo (assuming it has a wrapper or targeting the component directly if possible, or just the container)
                // Since CanvasSequence is a child, we can target the container's scale or opacity for a photo reveal effect
                .fromTo(containerRef.current.querySelector('canvas'),
                    { opacity: 0, scale: 1.1 },
                    { opacity: 1, scale: 1, duration: 3.5, ease: "power2.out" },
                    "<" // Start at same time as text
                );

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="relative w-full h-[100vh] bg-black text-white">
            <div className="sticky top-0 w-full h-screen overflow-hidden">
                <CanvasSequence
                    folderPath="hero"
                    frameCount={80}
                    triggerRef={containerRef}
                    end="+=150%"
                    yOffset={150}
                />

                {/* New Layout: Bottom Left aligned, minimal and bold */}
                <div ref={textRef} className="absolute top-30    left-8 md:top-0 md:left-24 z-50 pointer-events-none">
                    <h1 className="text-[12vw] leading-[0.85] font-black tracking-tighter uppercase font-sans">
                        Keyboard<br />
                        <span className="text-white">Revolution</span>
                    </h1>
                    <p className="mt-6 text-xl md:text-2xl font-light tracking-widest uppercase opacity-80 pl-2">
                        The Future of Typing is Here
                    </p>
                    <button className="mt-8 ml-2 px-8 py-3 bg-[red] text-white font-bold uppercase tracking-widest hover:scale-105 transition-transform cursor-pointer pointer-events-auto">
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Hero;
