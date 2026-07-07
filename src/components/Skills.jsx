import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const skillCategories = [
  {
    title: "Graphic Design",
    skills: ["Adobe Photoshop","Adobe Illustrator","Canva","Brand Identity","Social Media Design","Poster Design","Logo Design","Thumbnail Design","Print Design"],
    icon: (
      <svg className="w-8 h-8 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3l2.5 5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-1L12 3z"/>
      </svg>
    )
  },
  {
    title: "Video Editing & Graphics",
    skills: ["Adobe Premiere Pro","Adobe After Effects","Cinematic Video Editing","Title Animation","Reels & Shorts Editing","Color Correction","YouTube Content Editing"],
    icon: (
      <svg className="w-8 h-8 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14v4a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v4z"/>
      </svg>
    )
  },
  {
    title: "UI/UX Design",
    skills: ["Figma","Wireframing","Prototyping","User Interface Design","User Experience Design","Responsive Design","Design Systems"],
    icon: (
      <svg className="w-8 h-8 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h10M9 6v12"/>
      </svg>
    )
  },
  {
    title: "Web Development",
    skills: ["HTML5","CSS3","JavaScript","React.js","Responsive Web Design",],
    icon: (
      <svg className="w-8 h-8 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 18l6-6-6-6M8 6l-6 6 6 6M14 4l-4 16"/>
      </svg>
    )
  },
  {
    title: "Mobile App Development",
    skills: ["Flutter","Dart","Firebase","Android App Development","Cross-Platform Development","State Management","App UI Design"],
    icon: (
      <svg className="w-8 h-8 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 3h8a2 2 0 012 2v14a2 2 0 01-2 2H8a2 2 0 01-2-2V5a2 2 0 012-2z"/>
      </svg>
    )
  },
  {
    title: "Data Analysis",
    skills: ["Microsoft Excel","Data Cleaning","Data Visualization","Dashboard Creation","Tableau","Power BI","SQL","Report Generation"],
    icon: (
      <svg className="w-8 h-8 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-6m4 6V7m4 10v-3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
    )
  },
  {
    title: "Professional Skills",
    skills: ["Creative Thinking","Problem Solving","Team Collaboration","Time Management","Communication","Project Management","Continuous Learning"],
    icon: (
      <svg className="w-8 h-8 text-[#ff2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m-6-3l6 3 6-3"/>
      </svg>
    )
  },
];

const Skills = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  return (
    <section id="skills" className="bg-[#0a0a0a] text-white py-24 px-6 md:px-12 w-full relative overflow-hidden font-sans border-t border-gray-950">
      {/* Decorative red glow */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-red-700/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-red-700/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center mb-20">
          <div className="inline-block border border-[#ff2a2a]/30 rounded-full px-5 py-1.5 text-xs text-[#ff2a2a] font-bold mb-4 bg-red-950/20 tracking-widest uppercase">
            My Capabilities
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6">
          Creative & Technical <span className="text-transparent [-webkit-text-stroke:1.5px_white]">Expertise</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto font-medium leading-relaxed">
          Combining creativity with modern development to build visually engaging, responsive, and user-friendly digital experiences.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="bg-zinc-950/60 border border-zinc-900 rounded-3xl p-8 hover:border-[#ff2a2a]/40 hover:bg-zinc-950 transition-all duration-500 group shadow-lg"
            >
              {/* Card Icon & Title */}
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-zinc-900 rounded-2xl group-hover:bg-[#ff2a2a]/10 transition-colors duration-500">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-[#ff2a2a] transition-colors duration-300">
                  {category.title}
                </h3>
              </div>

              {/* Skills Badges list */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-3.5 py-1.5 text-xs font-semibold bg-zinc-900/80 border border-zinc-800 text-zinc-300 rounded-xl hover:border-zinc-700 hover:text-white transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
