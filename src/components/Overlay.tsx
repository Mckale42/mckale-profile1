"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { overlayContent } from "@/data/site";
import { overlayRanges } from "@/lib/scrolly";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const y1 = useTransform(scrollYProgress, overlayRanges.intro.y, ["0vh", "-50vh"]);
    const opacity1 = useTransform(scrollYProgress, overlayRanges.intro.opacity, [1, 1, 0]);

    const y2 = useTransform(scrollYProgress, overlayRanges.left.y, ["50vh", "0vh", "-50vh"]);
    const opacity2 = useTransform(scrollYProgress, overlayRanges.left.opacity, [0, 1, 1, 0]);

    const y3 = useTransform(scrollYProgress, overlayRanges.right.y, ["50vh", "0vh", "-30vh"]);
    const opacity3 = useTransform(scrollYProgress, overlayRanges.right.opacity, [0, 1, 1, 0]);

    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-8 overflow-hidden">
            {/* Section 1 */}
            <motion.div 
                style={{ y: y1, opacity: opacity1 }}
                className="absolute text-center text-white px-6 max-w-6xl"
            >
                <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none">
                    {overlayContent[0].title}
                </h1>
                <p className="text-xl md:text-3xl mt-4 text-white/70 font-light">
                    {overlayContent[0].body}
                </p>
            </motion.div>

            {/* Section 2 */}
            <motion.div 
                style={{ y: y2, opacity: opacity2 }}
                className="absolute left-8 md:left-24 lg:left-32 top-1/2 -translate-y-1/2 text-left text-white max-w-xl"
            >
                <h2 className="text-5xl md:text-6xl font-semibold tracking-tight leading-tight mix-blend-screen">
                    {overlayContent[1].title}
                </h2>
                <div className="h-[2px] w-24 bg-white/40 my-6" />
                <p className="text-xl md:text-2xl text-white/70 font-light">
                    {overlayContent[1].body}
                </p>
            </motion.div>

            {/* Section 3 */}
            <motion.div 
                style={{ y: y3, opacity: opacity3 }}
                className="absolute right-8 md:right-24 lg:right-32 top-1/2 -translate-y-1/2 text-right text-white max-w-xl"
            >
                <h2 className="text-5xl md:text-6xl font-semibold tracking-tight leading-tight mix-blend-screen">
                    {overlayContent[2].title}
                </h2>
                <div className="h-[2px] w-24 bg-white/40 ml-auto my-6" />
                <p className="text-xl md:text-2xl text-white/70 font-light">
                    {overlayContent[2].body}
                </p>
            </motion.div>
        </div>
    );
}
