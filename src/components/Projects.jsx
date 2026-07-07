import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const projects = [
  {
    title: "Startup Facilitate Application",
    subtitle: "Startup Ecosystem & Business Support Platform",
    tech: [
      "Flutter",
      "Dart",
      "Firebase",
      "Figma",
      "REST API",
      "Android"
    ],
    description: "Developed a mobile application that connects entrepreneurs with startup resources, mentors, funding opportunities, and business support services through an intuitive user experience.",
    bullets: [
      "Designed and developed responsive Flutter screens with a clean and user-friendly interface.",
      "Integrated Firebase Authentication and Cloud Firestore for secure user management and real-time data storage.",
      "Implemented startup listings, mentor profiles, event management, and resource discovery features.",
      "Optimized application performance to deliver a smooth cross-platform experience on Android devices."
    ]
  },
  {
    title: "EventBuzz Application",
    subtitle: "College Events & Registration Platform",
    tech: [
      "Flutter",
      "Dart",
      "Firebase",
      "Cloud Firestore",
      "Firebase Authentication",
      "Android"
    ],
    description: "Developed a mobile application that enables students to discover, register for, and manage college events through a seamless and user-friendly platform.",
    bullets: [
      "Designed and developed responsive Flutter interfaces for event browsing, registration, and user profiles.",
      "Integrated Firebase Authentication and Cloud Firestore for secure user management and real-time event data.",
      "Implemented event search, category filtering, registration management, and event detail screens.",
      "Built an intuitive user experience with optimized navigation and responsive layouts across Android devices."
    ]
  },
  {
    title: "Hotel Management Food Booking & Order System",
    subtitle: "Restaurant & Hotel Food Ordering Web Application",
    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "PHP",
      "MySQL",
      "Bootstrap"
    ],
    description: "Developed a responsive web application that streamlines hotel food ordering, table reservations, and order management through an intuitive user interface.",
    bullets: [
      "Designed and developed responsive web pages for menu browsing, food ordering, and customer account management.",
      "Implemented secure user authentication and online food ordering with real-time order status updates.",
      "Built an admin dashboard to manage menu items, customer orders, reservations, and sales records.",
      "Integrated MySQL database operations for efficient storage and management of customers, orders, and menu data."
    ]
  },
  {
    title: "Graphic Design Portfolio",
    subtitle: "Creative Posters & Social Media Designs",
    tech: [
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Canva",
      "Figma"
    ],
    description: "A collection of professionally designed posters, social media creatives, branding materials, and promotional graphics created for clients and personal projects.",
    bullets: [
      "Designed eye-catching posters, banners, flyers, and promotional materials for various industries.",
      "Created engaging social media creatives with modern layouts, typography, and branding elements.",
      "Developed visually consistent designs focused on user engagement and brand identity.",
      "Delivered high-quality print-ready and digital assets optimized for multiple platforms."
    ],
    liveUrl: "https://drive.google.com/file/d/1MLXDzYxhQYFO7_QTwxS_Y5_mSdLvzTcK/view?usp=sharing"
  },
  {
    title: "Movie Booking App UI/UX",
    subtitle: "Figma UI/UX Prototype",
    tech: [
      "Figma",
      "UI Design",
      "UX Design",
      "Wireframing",
      "Prototyping",
      "Design Systems"
    ],
    description: "Designed a modern movie ticket booking application in Figma, focusing on intuitive navigation, engaging visuals, and a seamless user experience.",
    bullets: [
      "Created low-fidelity wireframes and high-fidelity UI screens for the complete booking flow.",
      "Designed interactive prototypes with smooth navigation between home, movie details, seat selection, and payment screens.",
      "Applied responsive layouts, reusable components, and consistent design systems for a polished user experience.",
      "Focused on user-centered design principles, visual hierarchy, typography, and accessibility."
    ],
    liveUrl: "https://www.figma.com/proto/CLlKqpBd6umdnsqT8UnEG8/Movie-Ticket-Booking-App-Design--Community-?node-id=46-94&p=f&t=xnVHAJP2xc9WHT4v-1&scaling=min-zoom&content-scaling=fixed&page-id=43%3A1320&starting-point-node-id=46%3A94"
  },
];

const Projects = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out'
    });
  }, []);

  return (
    <section id="projects" className="bg-[#0f0f0f] text-white py-24 px-6 md:px-12 w-full relative overflow-hidden font-sans border-t border-zinc-900">
      
      {/* Background visual element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-700/5 rounded-full blur-[150px] pointer-events-none z-0"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center mb-20">
          <div className="inline-block border border-[#ff2a2a]/30 rounded-full px-5 py-1.5 text-xs text-[#ff2a2a] font-bold mb-4 bg-red-950/20 tracking-widest uppercase">
            My Portfolio
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-6">
            Work Experience & <span className="text-transparent [-webkit-text-stroke:1.5px_white]">Projects</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto font-medium leading-relaxed">
          A curated collection of creative design projects, branding work, and professional video editing crafted for clients and personal portfolios.
          </p>
        </div>

        {/* Timeline: Experience & Workshops */}
        <div data-aos="fade-up" className="mb-24 bg-zinc-950/40 border border-zinc-900 rounded-3xl p-8 md:p-12 space-y-10">
          
          {/* Litz Intern */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 pb-8 border-b border-zinc-900">
            <div>
              <span className="text-[10px] font-bold text-[#ff2a2a] uppercase tracking-wider bg-[#ff2a2a]/10 px-3.5 py-1.5 rounded-full">
                Flutter App Development Intern
              </span>
              <h3 className="text-2xl font-black mt-3">App Developer Intern</h3>
              <p className="text-gray-400 font-semibold mt-1">Litz Technologies,Coimbatore</p>
            </div>
            <div className="text-left md:text-right">
              <span className="text-zinc-500 font-mono text-xs bg-zinc-900 px-3.5 py-1.5 rounded-xl border border-zinc-800">
                May 2024 – Jun 2024
              </span>
            </div>
          </div>

          {/* Ux / Ui Internship */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 pb-8 border-b border-zinc-900">
            <div>
              <span className="text-[10px] font-bold text-[#ff2a2a] uppercase tracking-wider bg-[#ff2a2a]/10 px-3.5 py-1.5 rounded-full">
                Ux/Ui Internship
              </span>
              <h3 className="text-2xl font-black mt-3">User Experience and User Interface Intern</h3>
              <p className="text-gray-400 font-semibold mt-1">Infotact Solutions, Bangalore</p>
            </div>
            <div className="text-left md:text-right">
              <span className="text-zinc-500 font-mono text-xs bg-zinc-900 px-3.5 py-1.5 rounded-xl border border-zinc-800">
                Feb 2025 – May 2025
              </span>
            </div>
          </div>

          {/* Ux/Ui Workshop */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
            <div>
              <span className="text-[10px] font-bold text-[#ff2a2a] uppercase tracking-wider bg-[#ff2a2a]/10 px-3.5 py-1.5 rounded-full">
                Workshop & Bootcamp
              </span>
              <h3 className="text-2xl font-black mt-3">Ui Design Workshop</h3>
              <p className="text-gray-400 font-semibold mt-1">Lead Pro Infotech, Coimbatore</p>
            </div>
            <div className="text-left md:text-right">
              <span className="text-zinc-500 font-mono text-xs bg-zinc-900 px-3.5 py-1.5 rounded-xl border border-zinc-800">
                Dec 2024
              </span>
            </div>
          </div>

        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div 
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="bg-zinc-950/80 border border-zinc-900 rounded-3xl p-8 flex flex-col justify-between hover:border-[#ff2a2a]/30 transition-all duration-500 group shadow-xl"
            >
              <div>
                {/* Header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-black text-white group-hover:text-[#ff2a2a] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider mt-1">
                    {project.subtitle}
                  </p>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-1 text-[10px] font-bold bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Brief description */}
                <p className="text-sm font-semibold text-zinc-300 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-3 list-none pl-0 text-xs md:text-sm text-zinc-400 font-medium mb-6">
                  {project.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a2a] shrink-0 mt-2"></span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button for LMS */}
              {project.liveUrl && (
                <a 
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 justify-center w-full px-5 py-3.5 rounded-2xl bg-white text-black hover:bg-[#ff2a2a] hover:text-white font-bold transition-all duration-300 shadow-md text-sm cursor-pointer mt-4"
                >
                  Visit Live Project
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
