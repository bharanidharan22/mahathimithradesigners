'use client';

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Image as ImageIcon, Camera, PenTool, CheckCircle, Loader2, MessageCircle } from 'lucide-react';

export default function UploadDesign() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      setFile(droppedFile);
      setPreviewUrl(URL.createObjectURL(droppedFile));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      alert("Please upload a design first");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  return (
    <section id="upload" className="py-20 bg-[#0D1117] text-white">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-4 bg-gradient-to-r from-[#C9A84C] via-[#D4AF37] to-[#E8D48B] text-transparent bg-clip-text"
          >
            Upload Your Design
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#B8BCC8] text-lg max-w-2xl mx-auto"
          >
            Share your inspiration and we'll bring it to life
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Upload Zone */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div 
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className="relative group cursor-pointer h-80 rounded-2xl border-2 border-dashed border-[#C9A84C]/50 hover:border-[#D4AF37] bg-[#252B3B]/50 hover:bg-[#252B3B] transition-all duration-300 flex flex-col items-center justify-center overflow-hidden"
            >
              <input 
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              
              <AnimatePresence mode="wait">
                {previewUrl ? (
                  <motion.div 
                    key="preview"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <img src={previewUrl} alt="Design Preview" className="w-full h-full object-cover opacity-60" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="text-center">
                        <CheckCircle className="w-12 h-12 text-[#D4AF37] mx-auto mb-2" />
                        <p className="font-medium text-[#E8D48B]">{file?.name}</p>
                        <p className="text-sm text-[#B8BCC8] mt-1">Click or drag to change</p>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="upload-prompt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center p-6"
                  >
                    <div className="w-20 h-20 mx-auto bg-[#1E2432] rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Upload className="w-10 h-10 text-[#C9A84C]" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Drag & drop your design here</h3>
                    <p className="text-[#6B7280]">or click to browse</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Accepted Types Pills */}
            <div className="flex flex-wrap gap-3 justify-center">
              {[
                { icon: ImageIcon, label: "Pinterest Image" },
                { icon: Camera, label: "Instagram Screenshot" },
                { icon: ImageIcon, label: "Photo" },
                { icon: PenTool, label: "Drawing" }
              ].map((type, index) => (
                <div key={index} className="flex items-center gap-2 bg-[#252B3B] px-4 py-2 rounded-full border border-[rgba(201,168,76,0.3)] text-sm text-[#B8BCC8]">
                  <type.icon className="w-4 h-4 text-[#C9A84C]" />
                  <span>{type.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Form & Results */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="bg-[#1E2432] p-8 rounded-2xl border border-[rgba(201,168,76,0.1)] shadow-xl"
                >
                  <h3 className="text-2xl font-serif text-[#E8D48B] mb-6">Design Details</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-[#B8BCC8] mb-2">Fabric Type</label>
                      <select className="w-full bg-[#252B3B] border border-[rgba(201,168,76,0.3)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-colors">
                        <option value="Silk">Silk</option>
                        <option value="Cotton">Cotton</option>
                        <option value="Velvet">Velvet</option>
                        <option value="Net">Net</option>
                        <option value="Linen">Linen</option>
                        <option value="Organza">Organza</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#B8BCC8] mb-2">Design Area</label>
                      <select className="w-full bg-[#252B3B] border border-[rgba(201,168,76,0.3)] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-colors">
                        <option value="Neck">Neck</option>
                        <option value="Back">Back</option>
                        <option value="Sleeve">Sleeve</option>
                        <option value="Full Blouse">Full Blouse</option>
                        <option value="Border">Border</option>
                        <option value="Pallu">Pallu</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#B8BCC8] mb-2">Size (inches)</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 10x12" 
                        className="w-full bg-[#252B3B] border border-[rgba(201,168,76,0.3)] rounded-lg px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#B8BCC8] mb-2">Budget Range (₹)</label>
                      <input 
                        type="text" 
                        placeholder="e.g. 5000-8000" 
                        className="w-full bg-[#252B3B] border border-[rgba(201,168,76,0.3)] rounded-lg px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-colors"
                      />
                    </div>
                  </div>
                  
                  <div className="mb-8">
                    <label className="block text-sm font-medium text-[#B8BCC8] mb-2">Additional Notes</label>
                    <textarea 
                      rows={3} 
                      placeholder="Any specific colors or elements you want to emphasize?"
                      className="w-full bg-[#252B3B] border border-[rgba(201,168,76,0.3)] rounded-lg px-4 py-3 text-white placeholder-[#6B7280] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-colors resize-none"
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#C9A84C] to-[#D4AF37] hover:from-[#D4AF37] hover:to-[#E8D48B] text-[#0D1117] font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Analyzing Design...
                      </>
                    ) : (
                      'Submit for Review'
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#1E2432] p-8 rounded-2xl border border-[#C9A84C]/30 shadow-[0_0_30px_rgba(201,168,76,0.15)] relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#C9A84C]/20 to-transparent rounded-bl-full pointer-events-none" />
                  
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-[#C9A84C]/20 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-serif text-[#E8D48B]">Design Analyzed</h3>
                      <p className="text-[#B8BCC8] text-sm">Here is our initial assessment</p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="bg-[#252B3B] p-4 rounded-lg border border-[#C9A84C]/10 flex justify-between items-center">
                      <span className="text-[#B8BCC8]">Estimated Price</span>
                      <span className="font-semibold text-[#D4AF37] text-lg">₹4,500 - ₹7,000</span>
                    </div>
                    <div className="bg-[#252B3B] p-4 rounded-lg border border-[#C9A84C]/10 flex justify-between items-center">
                      <span className="text-[#B8BCC8]">Machine Suitability</span>
                      <span className="font-semibold text-white">Highly suitable</span>
                    </div>
                    <div className="bg-[#252B3B] p-4 rounded-lg border border-[#C9A84C]/10 flex justify-between items-center">
                      <span className="text-[#B8BCC8]">Completion Time</span>
                      <span className="font-semibold text-white">3-4 working days</span>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-lg font-medium text-[#E8D48B] mb-3">Designer Suggestions</h4>
                    <ul className="space-y-2 text-[#B8BCC8] text-sm list-disc list-inside">
                      <li>Use Zari thread for the floral outlines to add elegance</li>
                      <li>Incorporate small pearl beads in the center of the motifs</li>
                      <li>We recommend silk lining for better structural support</li>
                    </ul>
                  </div>

                  <button 
                    onClick={() => window.open('https://wa.me/1234567890', '_blank')}
                    className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Chat on WhatsApp to Finalize
                  </button>

                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="w-full mt-4 text-[#B8BCC8] hover:text-white text-sm transition-colors"
                  >
                    Upload Another Design
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
