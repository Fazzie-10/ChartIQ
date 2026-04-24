import { motion } from 'motion/react';
import React from 'react';

interface AnalysisOverlayProps {
    imageSrc: string;
    isScanning: boolean;
}

export function AnalysisOverlay({ imageSrc, isScanning }: AnalysisOverlayProps) {
    return (
        <div className="relative w-full h-full min-h-[400px] flex items-center justify-center rounded-[2rem] overflow-hidden group bg-slate-50">
            <img 
                src={imageSrc} 
                alt="Source to analyze" 
                className="w-full h-full object-contain z-0 relative"
            />
            {isScanning && (
                <>
                    <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] z-10" />
                    
                    <motion.div
                        className="absolute left-0 w-full h-[1px] bg-[#10b981] shadow-[0_0_15px_2px_rgba(16,185,129,0.5)] z-20"
                        initial={{ top: '0%' }}
                        animate={{ top: ['0%', '100%', '0%'] }}
                        transition={{ 
                            duration: 2.5, 
                            repeat: Infinity, 
                            ease: "easeInOut" 
                        }}
                    >
                        <div className="w-full h-24 bg-gradient-to-b from-[#10b981]/10 to-transparent"></div>
                    </motion.div>
                    
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white/90 shadow-lg backdrop-blur-md border border-slate-200 px-6 py-2 rounded-full flex items-center gap-3 z-30">
                        <span className="animate-pulse w-2 h-2 bg-[#10b981] rounded-full"></span>
                        <span className="text-xs font-bold tracking-widest text-slate-700">ANALYZING COMPOSITION...</span>
                    </div>
                </>
            )}
        </div>
    );
}
