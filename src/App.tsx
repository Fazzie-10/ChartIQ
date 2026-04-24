import React, { useState } from 'react';
import { Sparkles, AlertTriangle, Layers, Zap, Linkedin, Twitter, Github, Mail, Music2, Youtube, Instagram, Facebook, Heart, ChevronDown, Check, ScanSearch, Compass, Wand2 } from 'lucide-react';
import { UploadZone } from './components/UploadZone';
import { AnalysisOverlay } from './components/AnalysisOverlay';
import { ChartCard } from './components/ChartCard';
import { analyzeChartImage, AnalysisResponse } from './services/gemini';
import { resizeImageToMaxEdge } from './services/image';

const TOOLS = ['Tableau', 'Power BI', 'Looker Studio', 'Excel', 'Python (Matplotlib/Seaborn)', 'D3.js', 'React Recharts', 'Canva', 'Figma'];
const VISUAL_TYPES = ['Dashboard', 'Infographic', 'Report'];

function FaqItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200">
      <button 
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-bold text-slate-800 text-lg">{question}</span>
        <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="pb-6 text-slate-600 text-base leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [selectedTool, setSelectedTool] = useState<string>('Power BI');
  const [selectedVisualType, setSelectedVisualType] = useState<string>('Dashboard');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = async (file: File) => {
    setImageFile(file);
    setResults(null);
    setError(null);
    
    // Create preview
    const objectUrl = URL.createObjectURL(file);
    setPreviewSrc(objectUrl);
  };

  const processImage = async (file: File, tool: string, vType: string) => {
    setIsAnalyzing(true);
    setError(null);
    
    try {
      const base64Data = await resizeImageToMaxEdge(file, 2048, 0.95);
      const analysis = await analyzeChartImage(base64Data, tool, vType);
      setResults(analysis);
      
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred during analysis.");
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleToolChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedTool(e.target.value);
  };

  const handleVisualTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedVisualType(e.target.value);
  };

  const handleStartAnalysis = () => {
    if (imageFile) {
      processImage(imageFile, selectedTool, selectedVisualType);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans selection:bg-[#10b981]/20 flex flex-col">
      {/* Header Navigation */}
      <header className="flex items-center justify-between px-4 md:px-8 py-5 border-b border-slate-200/60 bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#10b981] rounded-xl flex items-center justify-center shadow-sm">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-slate-900 font-extrabold text-xl tracking-tight">ChartIQ</h1>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
          <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</a>
          <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
          <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
        </div>

        <div className="flex items-center gap-6">
          <a href="#app" className="bg-[#10b981] hover:bg-[#059669] text-white px-5 py-2.5 rounded-full flex items-center gap-2 text-sm font-bold shadow-sm transition-colors">
            <Sparkles className="w-4 h-4" />
            <span>Try for free</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 pt-16 md:pt-24 pb-12 md:pb-16 flex flex-col items-center text-center">
        <div className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-slate-200 bg-white shadow-sm text-[#10b981] text-[10px] font-bold tracking-[0.2em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
          By AnalystFemi
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
          Universal Chart Intelligence for
          <br />
          <span className="text-[#10b981]">Every Data Visualization</span>
        </h1>
        
        <p className="text-lg text-slate-500 max-w-2xl leading-relaxed">
          Extract professional build logic from dashboards, infographics, and charts. The ultimate intelligence tool for Power BI, Excel, Tableau, Canva, and Figma.
        </p>
      </section>

      {/* Main App Container */}
      <main id="app" className="max-w-[1600px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl md:rounded-[2.5rem] shadow-[0_8px_40px_rgb(0,0,0,0.06)] border border-slate-100 p-4 sm:p-6 md:p-10">
          
          {/* Controls Row */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Visual Type</label>
              <select 
                value={selectedVisualType}
                onChange={handleVisualTypeChange}
                disabled={isAnalyzing}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 font-semibold focus:ring-2 focus:ring-[#10b981] focus:border-transparent outline-none disabled:opacity-50 transition-all cursor-pointer"
              >
                {VISUAL_TYPES.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Target Framework/Tool</label>
              <select 
                value={selectedTool}
                onChange={handleToolChange}
                disabled={isAnalyzing}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 font-semibold focus:ring-2 focus:ring-[#10b981] focus:border-transparent outline-none disabled:opacity-50 transition-all cursor-pointer"
              >
                {TOOLS.map(tool => (
                  <option key={tool} value={tool}>{tool}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Upload & Vision Scan (Col 5) */}
            <section className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Source Analysis</h2>
              </div>
              
              <div className="flex-1 flex flex-col relative rounded-[2rem] overflow-hidden min-h-[400px]">
                {previewSrc ? (
                  <AnalysisOverlay imageSrc={previewSrc} isScanning={isAnalyzing} />
                ) : (
                  <UploadZone onImageSelect={handleImageSelect} isLoading={isAnalyzing} />
                )}
              </div>
              
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 px-2 mt-2">
                {previewSrc ? (
                   <div className="flex flex-col w-full gap-4">
                     <button 
                       onClick={handleStartAnalysis} 
                       disabled={isAnalyzing}
                       className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-bold py-3 px-4 rounded-xl shadow-sm transition-colors text-sm uppercase tracking-widest disabled:opacity-50"
                     >
                       {isAnalyzing ? "Extracting Logic..." : "Extract Logic"}
                     </button>
                     <button onClick={() => { setPreviewSrc(null); setResults(null); setImageFile(null); }} className="hover:text-[#10b981] font-bold focus:outline-none uppercase tracking-wider transition-colors self-start">
                        ← Clear & Upload New
                     </button>
                   </div>
                ) : (
                   <span>WAITING FOR INPUT...</span>
                )}
              </div>
            </section>

            {/* Right: Results Feed (Col 7) */}
            <section className="lg:col-span-7 flex flex-col gap-4">
              <h2 className="text-xs font-bold text-slate-800 uppercase tracking-widest pl-2">
                {results ? `Identification Results (${results.charts.length})` : 'Identification Results'}
              </h2>

              <div className="flex-1 flex flex-col gap-4">
                 {/* Empty State / Initial */}
                 {!previewSrc && !error && !results && !isAnalyzing && (
                   <div className="border border-slate-100 bg-slate-50 rounded-[2rem] flex flex-col items-center justify-center text-center p-12 min-h-[400px]">
                      <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                         <Layers className="w-8 h-8 text-slate-400" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-700 mb-2">Ready to analyze</h3>
                      <p className="text-slate-500 max-w-sm text-base leading-relaxed">
                        Upload a dashboard, infographic, or chart image to extract its composition and build steps.
                      </p>
                   </div>
                 )}

                 {/* Empty State / Image Uploaded */}
                 {previewSrc && !error && !results && !isAnalyzing && (
                   <div className="border border-slate-100 bg-slate-50 rounded-[2rem] flex flex-col items-center justify-center text-center p-12 min-h-[400px]">
                      <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                         <Sparkles className="w-8 h-8 text-[#10b981]" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-700 mb-2">Image loaded</h3>
                      <p className="text-slate-500 max-w-sm text-base leading-relaxed mb-6">
                        Select your visualization type and target tool, then click <strong>Extract Logic</strong> to generate instructions.
                      </p>
                   </div>
                 )}

                 {/* Error State */}
                 {error && (
                   <div className="bg-red-50 border border-red-100 rounded-2xl p-6 flex items-start gap-4">
                     <AlertTriangle className="w-6 h-6 text-red-500 shrink-0 mt-1" />
                     <div>
                       <h3 className="text-lg font-bold text-red-900 mb-2">Analysis Failed</h3>
                       <p className="text-red-700 text-sm leading-relaxed">{error}</p>
                     </div>
                   </div>
                 )}

                 {/* Loading State Skeleton */}
                 {isAnalyzing && !results && !error && (
                    <div className="space-y-6">
                      {[1, 2].map((i) => (
                         <div key={i} className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm animate-pulse">
                            <div className="h-5 w-1/3 bg-slate-200 rounded mb-4" />
                            <div className="h-3 w-3/4 bg-slate-100 rounded mb-2" />
                            <div className="h-3 w-1/2 bg-slate-100 rounded mb-8" />
                            <div className="h-24 w-full bg-slate-50 rounded" />
                         </div>
                      ))}
                    </div>
                 )}

                 {/* Results List */}
                 {results?.charts && (
                   <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      {results.charts.map((chart, idx) => (
                        <ChartCard 
                          key={idx} 
                          index={idx} 
                          data={chart} 
                          targetTool={selectedTool} 
                        />
                      ))}
                   </div>
                 )}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* How it works Section */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-[#10b981] text-[10px] font-bold tracking-[0.2em] uppercase">
            HOW IT WORKS
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Three simple steps</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">Bridge the gap between design and development effortlessly.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-sm relative text-center">
            <div className="w-14 h-14 bg-slate-50 text-[#10b981] rounded-2xl flex items-center justify-center font-black text-2xl mx-auto mb-6">1</div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Upload</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Drop in a screenshot of any dashboard, chart, KPI card, or infographic you want to replicate.</p>
          </div>
          <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-sm relative text-center mt-0 md:mt-8">
            <div className="w-14 h-14 bg-slate-50 text-[#10b981] rounded-2xl flex items-center justify-center font-black text-2xl mx-auto mb-6">2</div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Select Tool</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Tell ChartIQ what tool you're using. We support Tableau, Power BI, Excel, D3, React Recharts & more.</p>
          </div>
          <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-100 shadow-sm relative text-center mt-0 md:mt-16">
            <div className="w-14 h-14 bg-slate-50 text-[#10b981] rounded-2xl flex items-center justify-center font-black text-2xl mx-auto mb-6">3</div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Build</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Get detailed, tool-specific build instructions, calculation logic, and professional tips.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-[1400px] mx-auto px-6 py-24 md:py-32 my-12">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 text-[#10b981] text-[10px] font-bold tracking-[0.2em] uppercase">
            OUR FEATURES
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Designed for Data Professionals</h2>
          <p className="text-slate-500 text-lg max-w-3xl mx-auto leading-relaxed">ChartIQ bridges the gap between data visualization and professional design. Get the exact build steps you need, exactly where you need them.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div className="bg-white border border-slate-200 rounded-[2rem] p-8 lg:p-10 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-slate-50 text-[#10b981] rounded-xl flex items-center justify-center mb-8 border border-slate-100 shadow-sm">
              <ScanSearch className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Semantic Extraction</h3>
            <p className="text-slate-500 leading-relaxed text-sm lg:text-base">Our AI identifies charts, KPIs, layout structures, and graphic elements automatically, ensuring you have the exact blueprint for your tool.</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-[2rem] p-8 lg:p-10 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-slate-50 text-[#10b981] rounded-xl flex items-center justify-center mb-8 border border-slate-100 shadow-sm">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Logic & Concepts First</h3>
            <p className="text-slate-500 leading-relaxed text-sm lg:text-base">Every extraction comes with advanced tips and conceptual notes to ensure your dashboards are scalable and theoretically sound.</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-[2rem] p-8 lg:p-10 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-slate-50 text-[#10b981] rounded-xl flex items-center justify-center mb-8 border border-slate-100 shadow-sm">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Tool-Ready Instructions</h3>
            <p className="text-slate-500 leading-relaxed text-sm lg:text-base">Get detailed terminology and formulas tailored perfectly for Power BI, Excel, Tableau, Canva, React, and Figma.</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-[2rem] p-8 lg:p-10 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-slate-50 text-[#10b981] rounded-xl flex items-center justify-center mb-8 border border-slate-100 shadow-sm">
              <Wand2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">High-Fidelity Analysis</h3>
            <p className="text-slate-500 leading-relaxed text-sm lg:text-base">Powered by Gemini 3.1 Vision, we capture every granular detail from your visualizations to ensure nothing is missed in reverse-engineering.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-slate-50 py-24 md:py-32 mb-12 border-y border-slate-200/60">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Loved by Analysts</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">See how ChartIQ is changing the workflow for data professionals.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
              <p className="text-slate-600 leading-relaxed italic mb-8">"ChartIQ saved me hours of manual reverse-engineering. The visual extraction is surprisingly accurate, especially for complex Power BI dashboards."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400">CO</div>
                <div>
                  <div className="font-bold text-slate-900">Chinedu Okafor</div>
                  <div className="text-sm text-slate-500">Senior Data Analyst</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
              <p className="text-slate-600 leading-relaxed italic mb-8">"The ability to get exact build steps for Tableau instantly is a game changer. It ensures standard approaches across all our internal reports with zero effort."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400">AB</div>
                <div>
                  <div className="font-bold text-slate-900">Amina Bello</div>
                  <div className="text-sm text-slate-500">BI Developer</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
              <p className="text-slate-600 leading-relaxed italic mb-8">"I use ChartIQ to audit our data models and visuals for structure. The conceptual notes and pro tips help us catch logic issues before deployment."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-400">OA</div>
                <div>
                  <div className="font-bold text-slate-900">Oluwaseun Adeyemi</div>
                  <div className="text-sm text-slate-500">Analytics Engineer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-5xl mx-auto px-6 py-24 md:py-32">
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-[#10b981] text-[10px] font-bold tracking-[0.2em] uppercase">
            PRICING
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Free for Everyone</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed">ChartIQ is currently in public beta and free to use for all data professionals.</p>
        </div>
        
        <div className="bg-white rounded-[2.5rem] p-10 md:p-14 border-2 border-slate-100 shadow-[0_8px_40px_rgb(0,0,0,0.06)] relative overflow-hidden max-w-2xl mx-auto">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Beta Access</h3>
            <p className="text-slate-500">Full access to all AI extraction features.</p>
          </div>
          <div className="flex items-baseline gap-2 mb-10">
            <span className="text-6xl font-black text-slate-900">$0</span>
            <span className="text-slate-500 font-medium">/ forever</span>
          </div>
          <div className="space-y-4 mb-10">
            {[
              'Unlimited Visual Extractions',
              'Power BI, Excel, Tableau, Figma & more',
              'Logic & Conceptual Analysis',
              'High-Res Image Upscaling',
              'Semantic Role Identification'
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <Check className="w-5 h-5 text-[#10b981]" />
                <span className="text-slate-700 font-medium">{feature}</span>
              </div>
            ))}
          </div>
          
          <a href="#app" className="block w-full text-center bg-[#10b981] hover:bg-[#059669] text-white font-bold py-4 px-10 rounded-xl transition-colors shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-6 py-24 md:py-32 mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 mb-12 md:mb-16 text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <FaqItem 
            question="What is ChartIQ?" 
            answer="ChartIQ is a tool powered by AI that extracts structural and conceptual data from any dashboard, chart, or infographic you upload, giving you a detailed blueprint so you can rebuild it in your preferred tool."
          />
          <FaqItem 
            question="How do I apply the build steps to my tools?" 
            answer="Upload your screenshot, select your platform (like Power BI, Tableau, or Excel), and ChartIQ provides instructions tailored exactly to that environment, with the specific terminology and formulas you need."
          />
          <FaqItem 
            question="Is this tool free to use?" 
            answer="Yes, ChartIQ is currently free for the data visualization community while in beta. Use it to speed up your workflow and share it with colleagues!"
          />
          <FaqItem 
            question="Can I use it for infographics?" 
            answer="Absolutely. Our model identifies distinct graphical components—whether it's a scatter plot or a highly customized design element—giving you the layout and construction logic for tools like Canva or Figma."
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-50 border-t border-slate-200/60 py-24 md:py-32 text-center px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Ready to extract your<br />next chart build logic?</h2>
          <p className="text-slate-500 text-xl max-w-3xl mx-auto mb-12">Start saving time on structural replication and dashboard engineering.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <a href="#app" className="w-full sm:w-auto bg-[#10b981] hover:bg-[#059669] text-white font-bold py-4 px-10 rounded-full transition-colors shadow-sm">
              Get Started Now
            </a>
            <a href="#how-it-works" className="w-full sm:w-auto bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-bold py-4 px-10 rounded-full transition-colors shadow-sm">
              How to Use
            </a>
          </div>

          {/* Contact Block */}
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
            <div>
              <h3 className="text-slate-800 font-bold text-lg mb-1">Any feature requests or suggestions?</h3>
              <p className="text-slate-500 text-sm">Contact AnalystFemi and let us know.</p>
            </div>
            <a href="mailto:joshuaakintayo21@gmail.com" className="inline-flex shrink-0 items-center gap-2 bg-[#10b981]/10 text-[#10b981] hover:bg-[#10b981] hover:text-white font-bold py-3 px-6 rounded-xl transition-colors">
              <Mail className="w-4 h-4 shrink-0" />
              <span>joshuaakintayo21@gmail.com</span>
            </a>
          </div>
        </div>
      </section>
      
      {/* Footer Section */}
      <footer className="bg-[#0f172a] pt-16 pb-8 mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
            {/* Column 1: Brand & Info (Span 4) */}
            <div className="col-span-1 md:col-span-5 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#10b981] rounded flex items-center justify-center">
                  <Layers className="w-5 h-5 text-white" />
                </div>
                <span className="text-white font-bold text-xl tracking-tight">ChartIQ</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                The ultimate chart intelligence tool for data professionals. Extract, analyze, and export professional build logic from any dashboard in seconds.
              </p>
              <p className="text-slate-400 text-sm mt-4">
                Made with <Heart className="w-4 h-4 inline text-pink-500 fill-pink-500 mx-1" /> by <a href="https://linktr.ee/AnalystFemi" target="_blank" rel="noreferrer" className="text-[#10b981] font-semibold hover:underline">AnalystFemi</a>
              </p>
            </div>

            {/* Column 2: Quick Links (Span 3) */}
            <div className="col-span-1 md:col-span-3 flex flex-col gap-5">
              <h4 className="text-slate-500 text-xs font-bold tracking-[0.2em] uppercase mb-1">Quick Links</h4>
              <a href="#how-it-works" className="text-slate-300 text-sm hover:text-white transition-colors">How it works</a>
              <a href="#features" className="text-slate-300 text-sm hover:text-white transition-colors">Features</a>
              <a href="#pricing" className="text-slate-300 text-sm hover:text-white transition-colors">Pricing</a>
              <a href="#app" className="text-slate-300 text-sm hover:text-white transition-colors">Try the tool</a>
            </div>

            {/* Column 3: Connect & Box (Span 4) */}
            <div className="col-span-1 md:col-span-4 flex flex-col gap-6">
              <h4 className="text-slate-500 text-xs font-bold tracking-[0.2em] uppercase mb-1">Connect</h4>
              <div className="flex flex-wrap gap-3">
                <a href="https://www.linkedin.com/in/joshua-akintayo/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#10b981] hover:text-white transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://x.com/_joshuafemi?s=21" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#10b981] hover:text-white transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://github.com/Pajo00" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#10b981] hover:text-white transition-colors">
                  <Github className="w-4 h-4" />
                </a>
                <a href="https://www.tiktok.com/@analystfemi" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#10b981] hover:text-white transition-colors">
                  <Music2 className="w-4 h-4" />
                </a>
                <a href="https://www.youtube.com/@AnalystFemi" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#10b981] hover:text-white transition-colors">
                  <Youtube className="w-4 h-4" />
                </a>
                <a href="https://www.instagram.com/_joshua.femi/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#10b981] hover:text-white transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://web.facebook.com/profile.php?id=100087293221410" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#10b981] hover:text-white transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="mailto:joshuaakintayo21@gmail.com" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-[#10b981] hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                </a>
              </div>
              
              <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5 mt-2">
                <p className="text-slate-300 text-sm leading-relaxed">
                  ChartIQ is a free tool for the data visualization community. If it saves you time, share it with a colleague. 📊
                </p>
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-slate-800 mb-8" />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 ChartIQ. Built by AnalystFemi. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
