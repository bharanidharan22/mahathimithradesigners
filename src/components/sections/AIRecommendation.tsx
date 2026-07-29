'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, Image as ImageIcon, Shirt, Scissors, Palette, Share2, Save } from 'lucide-react';

export default function AIRecommendation() {
  const [sareeFile, setSareeFile] = useState<File | null>(null);
  const [sareePreview, setSareePreview] = useState<string | null>(null);
  
  const [blouseFile, setBlouseFile] = useState<File | null>(null);
  const [blousePreview, setBlousePreview] = useState<string | null>(null);

  const sareeInputRef = useRef<HTMLInputElement>(null);
  const blouseInputRef = useRef<HTMLInputElement>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSareeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSareeFile(file);
      setSareePreview(URL.createObjectURL(file));
      setShowResults(false);
    }
  };

  const handleBlouseUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setBlouseFile(file);
      setBlousePreview(URL.createObjectURL(file));
      setShowResults(false);
    }
  };

  const handleAnalyze = () => {
    if (!sareeFile && !blouseFile) {
      alert("Please upload at least one photo");
      return;
    }
    setIsAnalyzing(true);
    setShowResults(false);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 2500);
  };

  return (
    <section id="ai-recommendation" className="py-20 relative overflow-hidden bg-[#0D1117] text-white">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C9A84C]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[30rem] h-[30rem] bg-[#1E2432]/50 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#252B3B] border border-[#C9A84C]/30 px-4 py-1.5 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-sm font-medium text-[#E8D48B]">AI-Powered</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold mb-4 bg-gradient-to-r from-[#C9A84C] via-[#D4AF37] to-[#E8D48B] text-transparent bg-clip-text"
          >
            AI Design Recommendation
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#B8BCC8] text-lg max-w-2xl mx-auto"
          >
            Upload your garment photo and get personalized embroidery suggestions
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left - Upload Area */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Saree Upload */}
              <div 
                onClick={() => sareeInputRef.current?.click()}
                className="relative group cursor-pointer aspect-square rounded-2xl border-2 border-dashed border-[#C9A84C]/30 hover:border-[#D4AF37] bg-[#1E2432] hover:bg-[#252B3B] transition-all duration-300 flex flex-col items-center justify-center overflow-hidden"
              >
                <input 
                  type="file" 
                  ref={sareeInputRef} 
                  onChange={handleSareeUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
                {sareePreview ? (
                  <div className="absolute inset-0">
                    <img src={sareePreview} alt="Saree" className="w-full h-full object-cover opacity-80" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                      <p className="text-sm font-medium text-white flex items-center gap-2">
                        <ImageIcon className="w-4 h-4" /> Saree Photo
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-6">
                    <ImageIcon className="w-10 h-10 text-[#C9A84C] mx-auto mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="font-medium text-[#E8D48B]">Upload Saree</h3>
                    <p className="text-xs text-[#6B7280] mt-1">Tap to browse</p>
                  </div>
                )}
              </div>

              {/* Blouse Upload */}
              <div 
                onClick={() => blouseInputRef.current?.click()}
                className="relative group cursor-pointer aspect-square rounded-2xl border-2 border-dashed border-[#C9A84C]/30 hover:border-[#D4AF37] bg-[#1E2432] hover:bg-[#252B3B] transition-all duration-300 flex flex-col items-center justify-center overflow-hidden"
              >
                <input 
                  type="file" 
                  ref={blouseInputRef} 
                  onChange={handleBlouseUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
                {blousePreview ? (
                  <div className="absolute inset-0">
                    <img src={blousePreview} alt="Blouse" className="w-full h-full object-cover opacity-80" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                      <p className="text-sm font-medium text-white flex items-center gap-2">
                        <Shirt className="w-4 h-4" /> Blouse Photo
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-6">
                    <Shirt className="w-10 h-10 text-[#C9A84C] mx-auto mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="font-medium text-[#E8D48B]">Upload Blouse</h3>
                    <p className="text-xs text-[#6B7280] mt-1">Tap to browse</p>
                  </div>
                )}
              </div>
            </div>

            <button 
              onClick={handleAnalyze}
              disabled={isAnalyzing || (!sareeFile && !blouseFile)}
              className="w-full bg-gradient-to-r from-[#C9A84C] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#E8D48B] disabled:opacity-50 disabled:cursor-not-allowed text-[#0D1117] font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#C9A84C]/20"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing Garment...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Analyze & Recommend
                </>
              )}
            </button>
          </motion.div>

          {/* Right - Results Panel */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-full flex flex-col"
          >
            <AnimatePresence mode="wait">
              {!showResults && !isAnalyzing && (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 border border-dashed border-[#252B3B] rounded-2xl flex flex-col items-center justify-center text-center p-8 bg-[#1E2432]/30"
                >
                  <Sparkles className="w-12 h-12 text-[#252B3B] mb-4" />
                  <p className="text-[#6B7280]">Upload your garments and click analyze to see AI recommendations</p>
                </motion.div>
              )}

              {isAnalyzing && (
                <motion.div 
                  key="analyzing"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="flex-1 border border-[#C9A84C]/20 rounded-2xl flex flex-col items-center justify-center text-center p-8 bg-[#1E2432]"
                >
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="w-16 h-16 border-4 border-[#252B3B] border-t-[#C9A84C] rounded-full mb-6"
                  />
                  <h3 className="text-xl font-serif text-[#E8D48B] mb-2">Analyzing Garment Details</h3>
                  <p className="text-[#B8BCC8]">Detecting colors, fabric, and patterns...</p>
                </motion.div>
              )}

              {showResults && (
                <motion.div 
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex-1 flex flex-col gap-6"
                >
                  {/* Result Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Matching Styles */}
                    <div className="bg-[#1E2432] p-5 rounded-xl border border-[#C9A84C]/10 hover:border-[#C9A84C]/30 transition-colors">
                      <div className="flex items-center gap-2 mb-4 text-[#E8D48B]">
                        <Scissors className="w-5 h-5" />
                        <h4 className="font-medium">Matching Styles</h4>
                      </div>
                      <ul className="space-y-3">
                        {[
                          { name: 'Floral Vine Work', match: 92 },
                          { name: 'Peacock Motifs', match: 85 },
                          { name: 'Geometrical Jali', match: 78 }
                        ].map((style, i) => (
                          <li key={i} className="flex justify-between items-center text-sm">
                            <span className="text-[#B8BCC8]">{style.name}</span>
                            <span className="text-[#D4AF37] font-medium bg-[#C9A84C]/10 px-2 py-0.5 rounded text-xs">{style.match}% Match</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Thread Colors */}
                    <div className="bg-[#1E2432] p-5 rounded-xl border border-[#C9A84C]/10 hover:border-[#C9A84C]/30 transition-colors">
                      <div className="flex items-center gap-2 mb-4 text-[#E8D48B]">
                        <Palette className="w-5 h-5" />
                        <h4 className="font-medium">Thread Colors</h4>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {[
                          { name: 'Antique Gold', hex: '#C9A84C' },
                          { name: 'Deep Maroon', hex: '#800000' },
                          { name: 'Emerald', hex: '#50C878' },
                          { name: 'Navy Blue', hex: '#000080' }
                        ].map((color, i) => (
                          <div key={i} className="flex flex-col items-center gap-1 group">
                            <div className="w-8 h-8 rounded-full border border-white/20 shadow-sm transition-transform group-hover:scale-110" style={{ backgroundColor: color.hex }} title={color.name} />
                            <span className="text-[10px] text-[#6B7280]">{color.name.split(' ')[0]}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Stone & Bead */}
                    <div className="bg-[#1E2432] p-5 rounded-xl border border-[#C9A84C]/10 hover:border-[#C9A84C]/30 transition-colors sm:col-span-2">
                      <h4 className="font-medium text-[#E8D48B] mb-3">Embellishment Recommendations</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-[#252B3B] p-3 rounded-lg text-sm text-[#B8BCC8]">
                          <span className="block text-white mb-1 font-medium">Stone & Bead Work</span>
                          Small Kundan stones with antique gold beads along the neckline
                        </div>
                        <div className="bg-[#252B3B] p-3 rounded-lg text-sm text-[#B8BCC8]">
                          <span className="block text-white mb-1 font-medium">Mirror Work</span>
                          Scattered small mirrors on the sleeves with thick zari borders
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 mt-auto pt-4">
                    <button className="flex-1 bg-[#252B3B] hover:bg-[#2A3143] text-white border border-[#C9A84C]/30 py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 font-medium">
                      <Save className="w-4 h-4" /> Save Recommendations
                    </button>
                    <button className="flex-1 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30 py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 font-medium">
                      <Share2 className="w-4 h-4" /> Share on WhatsApp
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
