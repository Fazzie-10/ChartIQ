import React from 'react';
import { ChartAnalysisResult } from '../services/gemini';
import { CheckCircle2, ChevronRight, Hash, Lightbulb, Wrench } from 'lucide-react';

interface ChartCardProps {
    data: ChartAnalysisResult;
    index: number;
    targetTool: string;
    key?: string | number;
}

export function ChartCard({ data, index, targetTool }: ChartCardProps) {
    const formattedIndex = (index + 1).toString().padStart(2, '0');

    return (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm relative overflow-hidden group hover:shadow-md hover:border-[#10b981]/30 transition-all duration-300">
            {/* Number Badge */}
            <div className="absolute top-0 right-0 p-4">
                <span className="bg-slate-100 text-slate-500 text-xs font-bold px-3 py-1 rounded-full flex items-center justify-center">
                    {formattedIndex}
                </span>
            </div>

            {/* Header */}
            <h3 className="text-slate-900 font-bold text-xl mb-1 pr-12">
                {data.chartName}
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-5">
                {data.purpose}
            </p>

            {/* Concept Note */}
            <div className="mb-5">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                    Concept Note
                </h4>
                <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-xl">
                    {data.conceptNote}
                </p>
            </div>

            <div className="space-y-4">
                {/* Build Steps */}
                <div>
                    <h4 className="text-[10px] uppercase font-bold text-slate-400 mb-2 tracking-widest">
                        Build Logic ({targetTool})
                    </h4>
                    <ul className="space-y-2.5">
                        {data.buildSteps.map((step, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                                <span className="text-[#10b981] shrink-0 mt-[2px] opacity-70">•</span>
                                <span className="leading-relaxed">{step}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Pro Tip */}
                <div className="bg-[#10b981]/5 border border-[#10b981]/10 rounded-xl p-4 mt-2">
                    <p className="text-xs text-slate-700 leading-relaxed">
                        <span className="font-bold text-[#10b981] uppercase tracking-wider text-[10px] mr-2">Pro Tip</span> 
                        {data.proTip}
                    </p>
                </div>
            </div>
        </div>
    );
}
