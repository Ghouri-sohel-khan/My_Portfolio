"use client";
import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, X, Download, ShieldCheck } from "lucide-react";

// Certification Data rescanned, rebuilt, and mapped to verify URLs
const certs = [
  {
    title: "Data Analysis Certification",
    issuer: "Microsoft & LinkedIn",
    date: "2024",
    id: "MS-LI-DA-01",
    file: "Data Analysis by Microsoft and LinkedIn (1).pdf",
    verifyUrl: "https://learn.microsoft.com/en-us/users/ghouri-sohel-khan/credentials/"
  },
  {
    title: "Business Analysis Certification",
    issuer: "Microsoft & LinkedIn",
    date: "2024",
    id: "MS-LI-BA-02",
    file: "Business Analysis by Microsoft and LinkedIn (2).pdf",
    verifyUrl: "https://learn.microsoft.com/en-us/users/ghouri-sohel-khan/credentials/"
  },
  {
    title: "AI Fundamentals Certification",
    issuer: "IBM",
    date: "2024",
    id: "IBM-AI-01",
    file: "Artificial intelligence fundamentals certificate.pdf",
    verifyUrl: "https://www.credly.com/"
  },
  {
    title: "Generative AI for Business Analysts",
    issuer: "Microsoft",
    date: "2024",
    id: "MC-GENAI-03",
    file: "Generative AI for Business Analysts cerrtificate.pdf",
    verifyUrl: "https://learn.microsoft.com/en-us/users/ghouri-sohel-khan/credentials/"
  },
  {
    title: "Prompt Engineering Certification",
    issuer: "IBM",
    date: "2024",
    id: "IBM-PE-04",
    file: "Prompt Engineering certificate.pdf",
    verifyUrl: "https://www.credly.com/"
  }
];

// Interactive 3D Tilt Cert Card
function CertCard({ cert, i, onClick }) {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const normalizedX = (x / rect.width) - 0.5;
    const normalizedY = (y / rect.height) - 0.5;
    
    setRotateX(-normalizedY * 15);
    setRotateY(normalizedX * 15);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: i * 0.08 }}
      style={{
        transform: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0px)`,
        transformStyle: "preserve-3d"
      }}
      className="glass-panel p-6 rounded-md border border-[rgba(255,49,49,0.12)] glass-panel-hover flex flex-col justify-between group cursor-pointer relative h-[180px]"
    >
      {/* Visual neon lines */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#ff3131]/20 group-hover:border-[#ff3131] group-hover:shadow-neon transition-colors" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#ff3131]/20 group-hover:border-[#ff3131] group-hover:shadow-neon transition-colors" />

      {/* Header Info */}
      <div className="flex items-start justify-between" style={{ transform: "translateZ(20px)" }}>
        <div className="flex flex-col gap-1.5 max-w-[80%]">
          <span className="text-[10px] font-cyber text-[#ff3131] tracking-widest uppercase">
            {cert.issuer} Verified
          </span>
          <h3 className="font-cyber text-xs md:text-sm tracking-wide font-bold text-white uppercase group-hover:text-[#ff3131] transition-colors leading-snug">
            {cert.title}
          </h3>
        </div>
        <div className="p-2 bg-[#ff3131]/5 border border-[#ff3131]/15 group-hover:border-[#ff3131] rounded-sm transition-colors duration-300">
          <Award className="w-4 h-4 text-[#ff3131] group-hover:rotate-12 transition-transform" />
        </div>
      </div>

      {/* Bottom Info */}
      <div className="flex items-end justify-between border-t border-white/5 pt-4" style={{ transform: "translateZ(10px)" }}>
        <div className="flex flex-col gap-0.5">
          <span className="text-[8px] font-mono text-zinc-500 uppercase">Credential ID</span>
          <span className="text-[10px] font-mono text-zinc-300">{cert.id}</span>
        </div>
        <span className="text-[10px] font-mono text-zinc-500">{cert.date}</span>
      </div>

    </motion.div>
  );
}

const CertificationsBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none select-none opacity-[0.05]">
      {/* Floating credential vectors */}
      <div className="absolute top-[10%] left-[5%] w-24 h-24 border border-dashed border-[#ff3131]/25 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
        <svg className="w-10 h-10 text-[#ff3131]/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      </div>

      <div className="absolute bottom-[20%] right-[8%] w-32 h-32 border border-[#ff3131]/15 rounded-sm flex items-center justify-center rotate-45 animate-[pulse_4s_infinite]">
        <div className="w-24 h-24 border border-dashed border-[#ff3131]/20 flex items-center justify-center">
          <span className="font-mono text-[8px] text-[#ff3131]/30">SECURE_ID</span>
        </div>
      </div>

      {/* Verification badging / hash codes in background */}
      <div className="absolute top-[35%] right-[6%] font-mono text-[7px] text-[#ff3131]/20 border border-[#ff3131]/10 p-2 rounded-sm hidden lg:block bg-black/40">
        <div className="text-[#ff3131]/60 font-bold border-b border-[#ff3131]/20 pb-0.5 mb-1 text-[8px]">VERIFIED_BLOCKCHAIN_HASH</div>
        <div>ID: 0x8a92f0... [MSFT_VALID]</div>
        <div>ID: 0x7c21c3... [IBM_VALID]</div>
        <div>SIG: verified_ecdsa_sha256</div>
      </div>

      {/* Grid lines */}
      <svg className="w-full h-full text-[#ff3131]/10" xmlns="http://www.w3.org/2000/svg">
        <line x1="0" y1="30%" x2="100%" y2="30%" stroke="currentColor" strokeWidth="0.5" />
        <line x1="0" y1="70%" x2="100%" y2="70%" stroke="currentColor" strokeWidth="0.5" />
        
        <circle cx="20%" cy="30%" r="3" fill="currentColor" />
        <circle cx="80%" cy="70%" r="3" fill="currentColor" />
      </svg>
    </div>
  );
};

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="py-20 px-4 relative overflow-hidden">
      <CertificationsBackground />
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16 gap-2">
          <span className="font-mono text-xs text-[#ff3131] tracking-[0.3em] uppercase">
            [SECURITY_CREDENTIALS]
          </span>
          <h2 className="text-xl sm:text-2xl md:text-4xl font-extrabold font-cyber tracking-wide text-white uppercase flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
            <span className="text-[#ff3131]">06.</span> VERIFIED_CERTIFICATIONS
          </h2>
          <div className="w-16 h-[2px] bg-[#ff3131]/60 mt-1 shadow-neon" />
        </div>

        {/* Cert Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, i) => (
            <CertCard key={cert.title} cert={cert} i={i} onClick={() => setSelectedCert(cert)} />
          ))}
        </div>

      </div>

      {/* Modal Popup with AnimatePresence */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-w-4xl w-full rounded-md border border-[#ff3131]/30 p-6 flex flex-col gap-4 relative cursor-default max-h-[90vh] overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 text-zinc-400 hover:text-[#ff3131] transition-colors p-1 bg-black/40 border border-white/5 rounded-sm hover:border-[#ff3131] z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title */}
              <div className="border-b border-[#ff3131]/20 pb-3 flex flex-col gap-1 pr-12">
                <span className="text-[10px] font-cyber text-[#ff3131] tracking-widest uppercase">
                  {selectedCert.issuer} Verified System
                </span>
                <h3 className="font-cyber text-sm md:text-lg font-bold text-white uppercase">
                  {selectedCert.title}
                </h3>
              </div>

              {/* Body content (PDF/Image) */}
              <div className="flex-1 w-full bg-black/60 border border-[#ff3131]/10 rounded-sm overflow-hidden flex items-center justify-center p-2 min-h-[300px] md:min-h-[500px]">
                {selectedCert.file ? (
                  selectedCert.file.toLowerCase().endsWith('.pdf') ? (
                    <iframe
                      src={`/certificates/${selectedCert.file}#toolbar=0&navpanes=0`}
                      className="w-full h-[45vh] md:h-[60vh] border-0 rounded-sm"
                      title={selectedCert.title}
                    />
                  ) : (
                    <img
                      src={`/certificates/${selectedCert.file}`}
                      className="max-w-full max-h-[60vh] object-contain rounded-sm"
                      alt={selectedCert.title}
                    />
                  )
                ) : (
                  <div className="text-center font-mono py-12 flex flex-col items-center gap-3">
                    <span className="text-[#ff3131] text-lg font-bold uppercase animate-pulse">
                      [DOCUMENT_OFFLINE]
                    </span>
                    <span className="text-zinc-500 text-xs">
                      CERTIFICATE VALIDATION PENDING OR PHYSICAL UPLOAD OFFLINE
                    </span>
                  </div>
                )}
              </div>

              {/* Footer actions */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-2">
                <div className="flex flex-col font-mono text-[9px] text-zinc-500">
                  <span>SYSTEM ID: {selectedCert.id}</span>
                  <span>VERIFIED ON: {selectedCert.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 bg-transparent border border-zinc-700 hover:border-[#ff3131] text-zinc-400 hover:text-white font-cyber text-[10px] tracking-wider transition-all duration-300 rounded-sm"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      VERIFY_CREDENTIAL
                    </a>
                  )}
                  {selectedCert.file && (
                    <a
                      href={`/certificates/${selectedCert.file}`}
                      download
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#ff3131]/10 border border-[#ff3131]/30 hover:border-[#ff3131] hover:bg-[#ff3131]/20 text-white font-cyber text-[10px] tracking-wider transition-all duration-300 rounded-sm hover:shadow-neon"
                    >
                      <Download className="w-3.5 h-3.5" />
                      DOWNLOAD
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
