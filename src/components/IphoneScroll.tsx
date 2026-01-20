'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';

const IMAGES_FOLDER = '/iphone-sequence';
const FRAME_COUNT = 40; // Total number of images in public/iphone-sequence
const FRAME_DIGITS = 3;

export default function IphoneScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    const getFramePath = (index: number) => {
        const frameNumber = (index + 1).toString().padStart(FRAME_DIGITS, '0');
        return `${IMAGES_FOLDER}/ezgif-frame-${frameNumber}.jpg`;
    };

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const imagePromises = Array.from({ length: FRAME_COUNT }).map((_, i) => {
                return new Promise<HTMLImageElement>((resolve, reject) => {
                    const img = new Image();
                    img.src = getFramePath(i);
                    img.onload = () => resolve(img);
                    img.onerror = reject;
                });
            });

            try {
                const loadedImages = await Promise.all(imagePromises);
                setImages(loadedImages);
                setIsLoading(false);
            } catch (err) {
                console.error('Error loading images:', err);
            }
        };

        loadImages();
    }, []);

    // Draw frame to canvas with "cover" behavior and High-DPI support
    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx || images.length === 0) return;

        // High-DPI / Retina Scaling
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();

        if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            // No need to scale ctx here as we calculate dimensions manually below
        }

        const validIndex = Math.min(Math.max(Math.round(index), 0), FRAME_COUNT - 1);
        const img = images[validIndex];

        if (!img) return;

        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const imgRatio = img.width / img.height;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
            drawWidth = canvasWidth;
            drawHeight = canvasWidth / imgRatio;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        } else {
            drawHeight = canvasHeight;
            drawWidth = canvasHeight * imgRatio;
            offsetX = (canvasWidth - drawWidth) / 2;
            offsetY = 0;
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);

        // Image smoothing for better quality
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Handle scroll-based frame updates
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const frameIndex = Math.floor(latest * (FRAME_COUNT - 1));
        renderFrame(frameIndex);
    });

    // Initial render
    useEffect(() => {
        if (!isLoading && images.length > 0) {
            renderFrame(0);
        }
    }, [isLoading, images]);

    return (
        <div ref={containerRef} className="relative h-[400vh] bg-white text-apple-black">
            {/* Loading State */}
            {isLoading && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center bg-white transition-opacity duration-1000">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-apple-gray border-t-apple-blue"></div>
                </div>
            )}

            {/* Sticky Canvas */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="h-full w-full grayscale-[0.2] transition-all duration-300"
                />
            </div>

            {/* Premium Text Overlays */}
            <div className="relative z-10 flex h-screen w-full flex-col items-center justify-center">
                <OverlaySection scrollYProgress={scrollYProgress} start={0} end={0.25}>
                    <motion.h1
                        className="text-display mb-6"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        iPhone 16
                    </motion.h1>
                    <motion.p
                        className="text-2xl font-medium text-gray-400 tracking-tight"
                        transition={{ delay: 0.3 }}
                    >
                        Built for Apple Intelligence.
                    </motion.p>
                </OverlaySection>

                <OverlaySection scrollYProgress={scrollYProgress} start={0.35} end={0.55}>
                    <h2 className="text-display mb-6">
                        Design, refined.
                    </h2>
                    <p className="text-2xl font-medium text-gray-400 tracking-tight leading-relaxed max-w-2xl text-center">
                        Aerospace‑grade aluminum. <br />
                        <span className="text-apple-black opacity-60">Engineered for endurance.</span>
                    </p>
                </OverlaySection>

                <OverlaySection scrollYProgress={scrollYProgress} start={0.65} end={0.85}>
                    <h2 className="text-display mb-6">
                        Titanium-strong.
                    </h2>
                    <p className="text-2xl font-medium text-gray-400 tracking-tight">
                        Beautifully durable.
                    </p>
                </OverlaySection>
            </div>
        </div>
    );
}

function OverlaySection({
    children,
    scrollYProgress,
    start,
    end,
}: {
    children: React.ReactNode;
    scrollYProgress: any;
    start: number;
    end: number;
}) {
    const opacity = useTransform(scrollYProgress,
        [start - 0.08, start, end, end + 0.08],
        [0, 1, 1, 0]
    );

    const y = useTransform(scrollYProgress,
        [start - 0.08, start, end, end + 0.08],
        [100, 0, 0, -100]
    );

    const scale = useTransform(scrollYProgress,
        [start - 0.08, start, end, end + 0.08],
        [0.95, 1, 1, 1.05]
    );

    return (
        <motion.div
            style={{ opacity, y, scale }}
            className="absolute inset-0 flex flex-col items-center justify-center px-4 pointer-events-none"
        >
            {children}
        </motion.div>
    );
}
