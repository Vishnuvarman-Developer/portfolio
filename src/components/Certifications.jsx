import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const certifications = [
  {
    title: "Digital Marketing",
    issuer: "HubSpot Academy",
    type: "Inbound & Digital Marketing",
    icon: (
      <svg
        className="w-6 h-6 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0-6v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>
      </svg>
    )
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte (Forage)",
    type: "Data Analysis & Business Intelligence",
    icon: (
      <svg
        className="w-6 h-6 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-6m4 6V7m4 10v-3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 002 2z"/>
      </svg>
    )
  },
  {
    title: "HTML & CSS for WEB DEVELOPMENT",
    issuer: "GUVI",
    type: "Frontend Web Development",
    icon: (
      <svg className="w-6 h-6 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 18l6-6-6-6M8 6l-6 6 6 6M14 4l-4 16"/>
      </svg>
    )
  },
  {
    title: "UI/UX Design",
    issuer: "INFOTACT Solutions",
    type: "3-Month Training & Internship",
    icon: (
      <svg className="w-6 h-6 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    )
  },
  {
    title: "Cyber Security Engineering",
    issuer: "SAP (Forage)",
    type: "Virtual Internship Program",
    icon: (
      <svg className="w-6 h-6 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
      </svg>
    )
  },
  {
    title: "Planning a Generative AI Project",
    issuer: "AWS Skill Builder",
    type: "Generative AI & Project Planning",
    icon: (
      <svg className="w-6 h-6 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M12 3a6 6 0 016 6c0 2.21-1.2 4.15-3 5.19V17a3 3 0 11-6 0v-2.81A5.98 5.98 0 016 9a6 6 0 016-6z"/>
      </svg>
    )
  },
  {
    title: "UI/UX Design",
    issuer: "LeadPro Infotech",
    type: "Workshop & Bootcamp",
    icon: (
      <svg className="w-6 h-6 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2 2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
    )
  },
];

const Certifications = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  return (
    <section id="certifications" className="bg-[#0a0a0a] text-white py-24 px-6 md:px-12 w-full relative overflow-hidden font-sans border-t border-zinc-950">
      
      {/* Decorative Red Blur background */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-red-700/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div data-aos="fade-up" className="text-center mb-16">
          <div className="inline-block border border-[#ff2a2a]/30 rounded-full px-5 py-1.5 text-xs text-[#ff2a2a] font-bold mb-4 bg-red-950/20 tracking-widest uppercase">
            Validated Competencies
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6">
            Professional <span className="text-transparent [-webkit-text-stroke:1.5px_white]">Certifications</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto font-medium leading-relaxed">
            Formally certified and verified capabilities across software engineering, AI workflows, and cybersecurity penetration testing.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <div 
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between hover:border-[#ff2a2a]/30 hover:bg-zinc-950/80 transition-all duration-300 group"
            >
              <div className="flex gap-4 items-start mb-4">
                <div className="p-2.5 bg-zinc-900 rounded-xl group-hover:bg-[#ff2a2a]/10 transition-colors duration-300 shrink-0">
                  {cert.icon}
                </div>
                <div>
                  <h3 className="text-base font-black text-white leading-snug group-hover:text-[#ff2a2a] transition-colors duration-300">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-bold text-zinc-500 mt-1 uppercase tracking-wide">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-zinc-900/60 mt-3 flex justify-between items-center text-[10px] font-bold text-zinc-400">
                <span>{cert.type}</span>
                <span className="text-[#ff2a2a]/70">Verified ✓</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;
