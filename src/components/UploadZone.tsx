import { UploadCloud, Image as ImageIcon } from 'lucide-react';
import React, { useCallback, useState } from 'react';

interface UploadZoneProps {
    onImageSelect: (file: File) => void;
    isLoading?: boolean;
}

export function UploadZone({ onImageSelect, isLoading = false }: UploadZoneProps) {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const file = e.dataTransfer.files[0];
            if (file.type.startsWith('image/')) {
                onImageSelect(file);
            }
        }
    }, [onImageSelect]);

    const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const file = e.target.files[0];
            if (file.type.startsWith('image/')) {
                onImageSelect(file);
            }
        }
    }, [onImageSelect]);

    return (
        <div 
            className={`
                relative flex-1 w-full flex flex-col items-center justify-center min-h-[400px]
                rounded-[2rem] border-2 border-dashed transition-all duration-200 cursor-pointer overflow-hidden
                ${isDragging 
                    ? 'border-[#10b981] bg-[#10b981]/5' 
                    : 'border-slate-200 bg-slate-50/50 hover:border-[#10b981]/30 hover:bg-white'
                }
                ${isLoading ? 'opacity-50 pointer-events-none' : ''}
            `}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-upload')?.click()}
            role="button"
            tabIndex={0}
            aria-label="Upload an image to analyze"
        >
            <input 
                id="file-upload" 
                type="file" 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileInput}
                aria-hidden="true"
            />
            
            <div className="flex flex-col flex-1 items-center justify-center p-8 text-center space-y-4">
                <div className="p-4 rounded-full bg-white border border-slate-100 text-slate-400 shadow-sm group-hover:text-[#10b981] transition-colors">
                    <UploadCloud className="w-8 h-8" />
                </div>
                <div>
                    <p className="text-sm font-semibold text-slate-600">
                        Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-slate-400 mt-2 max-w-[200px] mx-auto">
                        SVG, PNG, JPG or GIF (max 800x400px recommended)
                    </p>
                </div>
            </div>
        </div>
    );
}
