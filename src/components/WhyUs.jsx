import React, { useRef, useLayoutEffect } from 'react';
import CanvasSequence from './CanvasSequence';
import { gsap } from 'gsap';

const WhyUs = () => {
    const containerRef = useRef(null);
    const textContainerRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Animate words effectively
            const texts = textContainerRef.current.children;

            gsap.fromTo(texts,
                { opacity: 0, x: -50, filter: "blur(10px)" },
                {
                    opacity: 1,
                    x: 0,
                    filter: "blur(0px)",
                    stagger: 0.15,
                    duration: 0.6,
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top center",
                        end: "bottom bottom",
                        toggleActions: "play reverse play reverse",
                    }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="relative w-full h-[110vh] bg-black text-white">
            <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center">
                <CanvasSequence
                    folderPath="whyus"
                    frameCount={80}
                    triggerRef={containerRef}
                    start="top center"
                    end="bottom bottom"
                    yOffset={50}
                    toggleActions="play reverse play reverse"
                />

                {/* New Layout: Floating Glass Cards */}
                <div ref={textContainerRef} className="absolute inset-0 z-10 w-full h-full pointer-events-none">

                    {/* Card 1: Top Left */}
                    <div className="absolute top-[20%] left-[5%] md:left-[10%] p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl flex items-start gap-4 max-w-xs transition-transform hover:scale-105">
                        <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center mt-1 text-sm font-bold">✓</div>
                        <div>
                            <h3 className="text-2xl font-bold leading-tight">Quality Hardware</h3>
                            <p className="text-lg opacity-80 text-gray-300">Durable Components</p>
                        </div>
                    </div>

                    {/* Card 2: Top Right */}
                    <div className="absolute top-[25%] right-[5%] md:right-[10%] p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl flex items-start gap-4 max-w-xs transition-transform hover:scale-105">
                        <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center mt-1 text-sm font-bold">✓</div>
                        <div>
                            <h3 className="text-2xl font-bold leading-tight">Cutting-Edge</h3>
                            <p className="text-lg opacity-80 text-gray-300">Latest Tech Performance</p>
                        </div>
                    </div>

                    {/* Card 3: Bottom Left */}
                    <div className="absolute bottom-[25%] left-[5%] md:left-[10%] p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl flex items-start gap-4 max-w-xs transition-transform hover:scale-105">
                        <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center mt-1 text-sm font-bold">✓</div>
                        <div>
                            <h3 className="text-2xl font-bold leading-tight">Customization</h3>
                            <p className="text-lg opacity-80 text-gray-300">Comfort & Style</p>
                        </div>
                    </div>

                    {/* Card 4: Bottom Right */}
                    <div className="absolute bottom-[20%] right-[5%] md:right-[10%] p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl flex items-start gap-4 max-w-xs transition-transform hover:scale-105">
                        <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center mt-1 text-sm font-bold">✓</div>
                        <div>
                            <h3 className="text-2xl font-bold leading-tight">Tailored</h3>
                            <p className="text-lg opacity-80 text-gray-300">Personalized Experience</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default WhyUs;
