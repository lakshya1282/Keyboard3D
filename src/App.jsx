import React, { useEffect } from 'react';
import Lenis from 'lenis';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import Features from './components/Features';
import Footer from './components/Footer';

function App() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenis.destroy();
        }
    }, []);

    return (
        <div className="w-full min-h-screen bg-black overflow-x-hidden">
            <Hero />
            <WhyUs />
            <Features />
            <Footer />
        </div>
    );
}

export default App;
