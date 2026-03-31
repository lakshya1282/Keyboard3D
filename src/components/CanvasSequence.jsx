import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CanvasSequence = ({
    folderPath,
    frameCount,
    triggerRef,
    start = "top top",
    end = "bottom bottom",
    pin = false,
    yOffset = 0
}) => {
    const canvasRef = useRef(null);
    const [images, setImages] = useState([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const loadImages = async () => {
            const loadedImages = [];
            const imagePromises = [];

            for (let i = 0; i < frameCount; i++) {
                const promise = new Promise((resolve, reject) => {
                    const img = new Image();
                    const frameIndex = i.toString().padStart(4, '0');
                    img.src = `${folderPath}/${frameIndex}.jpg`;
                    img.onload = () => {
                        loadedImages[i] = img;
                        resolve(img);
                    };
                    img.onerror = (e) => {
                        console.error(`Failed to load image: ${img.src}`, e);
                        // Resolve anyway to avoid breaking the chain, maybe show placeholder?
                        resolve(null);
                    };
                });
                imagePromises.push(promise);
            }

            await Promise.all(imagePromises);
            setImages(loadedImages);
            setIsLoaded(true);
        };

        loadImages();
    }, [folderPath, frameCount]);

    useEffect(() => {
        if (!isLoaded || !canvasRef.current || !triggerRef.current || images.length === 0) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');

        // Set canvas dimensions to match the first image
        if (images[0]) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        // Drawing function
        const render = (index) => {
            if (images[index]) {
                // Draw image cover style
                const img = images[index];
                const hRatio = canvas.width / img.width;
                const vRatio = canvas.height / img.height;
                const ratio = Math.max(hRatio, vRatio);

                const centerShift_x = (canvas.width - img.width * ratio) / 2;
                const centerShift_y = (canvas.height - img.height * ratio) / 2;

                context.clearRect(0, 0, canvas.width, canvas.height);
                context.drawImage(
                    img,
                    0, 0, img.width, img.height,
                    centerShift_x, centerShift_y + yOffset, img.width * ratio, img.height * ratio
                );
            }
        };

        // Initial render
        render(0);

        const animationParams = { frame: 0 };

        const tween = gsap.to(animationParams, {
            frame: frameCount - 1,
            ease: "none",
            onUpdate: () => {
                render(Math.round(animationParams.frame));
            },
            scrollTrigger: {
                trigger: triggerRef.current,
                start: start,
                end: end,
                scrub: 1.5,
                pin: pin,
                markers: false, // Debugging
            }
        });

        // Handle resize
        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            render(Math.round(animationParams.frame));
        }
        window.addEventListener('resize', handleResize);

        return () => {
            tween.kill();
            ScrollTrigger.getAll().forEach(t => t.kill());
            window.removeEventListener('resize', handleResize);
        };
    }, [isLoaded, frameCount, triggerRef, images, start, end, pin]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full object-cover -z-10 pointer-events-none"
        />
    );
};

export default CanvasSequence;
