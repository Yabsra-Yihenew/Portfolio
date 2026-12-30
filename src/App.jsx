import React, { useState, useEffect, useRef } from 'react';
import { 
  Rocket, 
  ChevronRight, 
  Mail, 
  Linkedin, 
  Phone, 
  Github,
  MessageSquare, 
  Cpu, 
  Layers, 
  BarChart3, 
  Globe, 
  Palette, 
  FileText, 
  Briefcase, 
  ArrowUpRight,
  GraduationCap,
  Award,
  Code,
  LineChart,
  X,
  ArrowUp,
  Download,
  Sun,
  Moon,
  Image as ImageIcon
} from 'lucide-react';

import EwnetSolutionLogo from '/Images/EwnetSolutionLogo.png';
import EwnetS1 from '/Images/EwnetS1.png';
import EwnetS2 from '/Images/EwnetS2.png';
import EwnetS3 from '/Images/EwnetS3.png';
import Bens from '/Images/Bens.png';
import Bensp from '/Images/BensP.png';
import Telemedicine from '/Images/Telemedicine.png';
import Yesi from '/Images/YesI.png';
import Y from '/Images/Y.png';
import Tech1 from '/Images/Tech1.png';
import Tech2 from '/Images/Tech2.png';
import Tech3 from '/Images/Tech3.png';
import Tech4 from '/Images/Tech4.png';
import ui1 from '/Images/UI1.png';
import ui2 from '/Images/UI2.png';
import Alemhabesha from '/Images/Alemhabesha.png';
import Img3 from '/Images/3.png';
import Img4 from '/Images/4.png';
import cover from '/Images/cover.png';
import nova from '/Images/Nova.png';

// --- Animation Hook ---
const useScrollReveal = () => {
  const [revealed, setRevealed] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, revealed];
};

// --- Components ---

const Nav = ({ theme, onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-40 transition-colors duration-300 ${
      scrolled
        ? 'bg-white/90 dark:bg-[#0a0a0b]/90 backdrop-blur-xl border-b border-[#D8E4F8] dark:border-white/5 py-3 shadow-[0_8px_30px_rgba(15,76,129,0.10)] dark:shadow-2xl'
        : 'bg-transparent py-4 sm:py-6'
    }`}>
      <div className="container mx-auto !px-3 sm:!px-6 flex justify-center items-center relative">
        <div className="flex items-center justify-center gap-1.5 sm:gap-6 md:gap-10 xl:gap-14 font-black uppercase">
          {['About', 'Experience', 'Focus', 'Portfolio', 'Vision'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="mx-0 text-[9px] sm:text-[10px] md:text-[11px] tracking-[0.08em] sm:tracking-[0.15em] md:tracking-[0.4em] text-[#475569] hover:text-[#0F4C81] dark:text-gray-400 dark:hover:text-white transition-colors duration-300 cursor-pointer relative group py-1">
              <span className="relative z-10">{item}</span>
              <span className="absolute -bottom-1 left-1/2 w-0 h-[2px] bg-[#0F4C81] dark:bg-blue-500 transition-all duration-300 group-hover:w-full group-hover:left-0" />
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={theme === 'dark'}
          data-theme-toggle
          className="ml-2 sm:ml-6 shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border border-transparent bg-gradient-to-br from-[#0F4C81] to-blue-600 text-white shadow-md shadow-blue-900/20 hover:shadow-lg hover:to-blue-700 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-none dark:bg-white/5 dark:text-gray-300 dark:border-white/10 dark:hover:bg-white/10 dark:hover:text-white dark:shadow-none dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-[#0a0a0b] cursor-pointer"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="absolute right-6 hidden lg:block">
          <a href="#contact" className="mx-0 bg-[#0F4C81] text-white hover:bg-[#0D3E6B] border border-transparent shadow-md shadow-blue-900/20 hover:shadow-lg dark:bg-white dark:text-black dark:hover:bg-blue-600 dark:hover:text-white dark:border-white/10 dark:shadow-none px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle, centered = false }) => {
  const [ref, revealed] = useScrollReveal();
  return (
    <div 
      ref={ref}
      className={`mb-20 transition-all duration-1000 transform ${
        revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${centered ? 'text-center' : ''}`}
    >
      <h2 className="text-xs font-black tracking-[0.5em] uppercase text-[#0F4C81] dark:text-blue-500 mb-4">{subtitle}</h2>
      <h3 className="text-3xl md:text-5xl font-bold text-[#0F4C81] dark:text-white tracking-tighter leading-tight">{title}</h3>
      <div aria-hidden="true" className={`mt-6 h-1.5 w-20 rounded-full bg-gradient-to-r from-[#0F4C81] via-blue-500 to-[#F59E0B] dark:hidden ${centered ? 'mx-auto' : ''}`} />
    </div>
  );
};

const FocusCard = ({ icon: Icon, title, description, delay = 0 }) => {
  const [ref, revealed] = useScrollReveal();
  return (
    <div 
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`relative overflow-hidden !p-9 !rounded-3xl dark:!rounded-[18px] !bg-[#F8FAFF] dark:!bg-white/[0.02] border !border-[#D8E4F8] dark:!border-white/[0.06] shadow-[0_10px_35px_rgba(15,76,129,0.10)] dark:shadow-none hover:-translate-y-1.5 dark:hover:translate-y-0 hover:shadow-[0_24px_55px_rgba(15,76,129,0.18)] hover:!border-blue-300 transition-all duration-300 group transform ${
        revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0F4C81] via-blue-500 to-[#F59E0B] dark:hidden" />
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0F4C81] to-blue-600 text-white border border-transparent shadow-lg shadow-blue-900/25 dark:bg-none dark:bg-blue-500/10 dark:border-blue-500/20 dark:text-blue-400 dark:shadow-none flex items-center justify-center mb-8 dark:group-hover:bg-blue-500 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
        <Icon className="text-white dark:text-blue-400 dark:group-hover:text-white transition-colors" size={28} />
      </div>
      <h4 className="text-2xl font-bold text-[#0F4C81] dark:text-white mb-4 transition-colors">{title}</h4>
      <p className="text-[#475569] dark:text-gray-400 text-base leading-relaxed transition-colors">
        {description}
      </p>
    </div>
  );
};

// --- Experience Timeline Data (newest first) ---
const experiences = [
  {
    title: "Young Professional",
    organisation: "FC Africa, EthiopiAI Programme",
    dates: "Sep 2026 – Present",
    bullets: [
      "Support the team with use-case development and research in Ethiopia's health and education sectors",
      "Organise webinars on AI topics and internal IPLS sessions",
      "Work with other departments to support programme delivery",
      "Automate internal team tasks"
    ]
  },
  {
    title: "IT Specialist",
    organisation: "Jethi Software Development PLC",
    dates: "Aug 2025 – Sep 2026",
    bullets: [
      "Provided technical support and maintained computer systems, networks and user devices",
      "Handled software installation, updates and troubleshooting",
      "Contributed to maintaining and developing company digital systems and websites",
      "Prepared company profiles, proposals, technical and business documents and reports"
    ]
  },
  {
    title: "Machine Learning Intern",
    organisation: "iCog Labs",
    dates: "Mar 2025 – Jun 2025",
    bullets: [
      "Researched longevity pathways for Rejuve.Bio by analysing genomic data from long-lived Drosophila melanogaster (Methuselah flies) to identify human healthspan targets",
      "Built and queried biomedical knowledge graphs with Neo4j and Python",
      "Coordinated team tasks, version control and research documentation on GitHub"
    ]
  },
  {
    title: "UI Designer",
    organisation: "iCog",
    dates: "Nov 2024 – Mar 2025",
    bullets: [
      "Designed accessible, user-friendly interfaces for websites and applications",
      "Worked with developers and product teams to turn user needs into functional designs"
    ]
  },
  {
    title: "UI Designer (part-time, remote)",
    organisation: "Assetgallery",
    dates: "Jun 2024 – Jan 2025",
    bullets: [
      "Improved website segmentation to match the client's strategic goals"
    ]
  },
  {
    title: "Business Development Intern",
    organisation: "Efuye Gela",
    dates: "Jun 2024 – Sep 2024",
    bullets: [
      "Researched user behaviour and built personas for an educational app for parents and children",
      "Carried out market research and prepared reports, presentations and business proposals"
    ]
  },
  {
    title: "UI/UX Designer & Team Lead",
    organisation: "RDX Delta",
    dates: "Jun 2023 – Aug 2023",
    bullets: [
      "Led a team and coordinated project milestones; improved website segmentation and team coordination"
    ]
  }
];

// Hook lives at the top level of its own component — never inside .map()
const ExperienceItem = ({ title, organisation, dates, bullets }) => {
  const [ref, revealed] = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`relative pl-8 sm:pl-12 transition-all duration-1000 transform ${
        revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <span className="absolute left-0 top-8 w-5 h-5 rounded-full bg-white dark:bg-[#0a0a0b] border-2 border-[#0F4C81] dark:border-blue-500 flex items-center justify-center shadow-[0_0_0_4px_rgba(15,76,129,0.12)] dark:shadow-[0_0_15px_rgba(59,130,246,0.4)]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#0F4C81] dark:bg-blue-500" />
      </span>

      <div className="group p-8 sm:p-10 md:p-12 rounded-3xl bg-gradient-to-br from-white to-[#EFF6FF] dark:bg-none dark:bg-white/5 border border-[#D8E4F8] dark:border-white/10 shadow-[0_12px_35px_rgba(15,76,129,0.08)] dark:shadow-none hover:-translate-y-1.5 dark:hover:translate-y-0 hover:shadow-[0_24px_55px_rgba(15,76,129,0.16)] hover:border-blue-300 dark:hover:border-blue-500/50 transition-all duration-300">
        <span className="inline-block px-3 py-1 mb-4 rounded-full bg-gradient-to-r from-[#0F4C81] to-blue-600 border border-transparent shadow-md shadow-blue-900/20 text-[11px] font-bold uppercase tracking-wider text-white dark:bg-none dark:bg-blue-500/10 dark:border-blue-500/20 dark:text-blue-400 dark:shadow-none">
          {dates}
        </span>
        <h4 className="text-xl sm:text-2xl font-bold text-[#0F4C81] dark:text-white mb-1 transition-colors">
          {title}
        </h4>
        <p className="text-base font-semibold text-[#0F4C81] dark:text-blue-400 mb-5">
          {organisation}
        </p>
        <ul className="space-y-3 text-sm sm:text-base text-[#1E293B] dark:text-gray-400 leading-relaxed">
          {bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-start space-x-3">
              <span className="w-1.5 h-1.5 bg-[#0F4C81] dark:bg-blue-500 rounded-full mt-2 shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// Helper: supports files: ["/documents/a.pdf"] or files: [{ label: "Label", url: "/documents/a.pdf" }]
const getDocFiles = (project) => {
  if (!project || !Array.isArray(project.files)) return [];
  return project.files
    .filter(Boolean)
    .map((f) => {
      if (typeof f === 'string') {
        return { label: f.split('/').pop(), url: f };
      }
      return { label: f.label || (f.url ? f.url.split('/').pop() : ''), url: f.url };
    })
    .filter((f) => f.url);
};

// One shared card component — calls useScrollReveal at its top level (never inside .map)
const ProjectCard = ({ project, category, onOpen }) => {
  const [ref, revealed] = useScrollReveal();
  const liveUrl = project.liveLink || project.link || '';
  const docFiles = getDocFiles(project);

  return (
    <div
      ref={ref}
      onClick={() => onOpen(project)}
      className={`!p-0 group cursor-pointer relative overflow-hidden !bg-white dark:!bg-white/[0.02] border !border-[#D8E4F8] dark:!border-white/[0.06] !rounded-[32px] dark:!rounded-[18px] shadow-[0_12px_40px_rgba(15,76,129,0.10)] dark:shadow-none transition-all duration-300 hover:-translate-y-1.5 dark:hover:translate-y-0 hover:scale-100 dark:hover:scale-[1.02] hover:shadow-[0_28px_60px_rgba(15,76,129,0.20)] hover:!border-blue-300 dark:hover:!border-white/[0.06] transform ${
        revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0F4C81] via-blue-500 to-[#F59E0B] dark:hidden z-20" />
      {/* Background Image Container (soft visible wash in light mode under a white overlay; preserved faint image in dark mode) */}
      <div className="absolute inset-0 z-0 bg-transparent dark:bg-gradient-to-t dark:from-[#0d0d0f] dark:via-[#0d0d0f]/80 dark:to-transparent">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover opacity-20 dark:opacity-10 group-hover:opacity-35 dark:group-hover:opacity-30 group-hover:scale-110 transition-all duration-1000"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-white/50 dark:hidden" />
      </div>

      {/* Card Content */}
      <div className="relative z-10 p-8 sm:p-10 lg:p-14 flex flex-col h-full text-[#1E293B] dark:text-gray-300">
        <div className="flex justify-between items-start gap-4 mb-12 sm:mb-16">
          <span className="whitespace-nowrap text-[10px] font-black uppercase tracking-[0.15em] sm:tracking-[0.4em] text-[#0F4C81] dark:text-blue-400 px-3 py-1.5 sm:px-4 bg-[#0F4C81]/10 dark:bg-blue-500/10 border border-[#0F4C81]/20 dark:border-blue-500/20 rounded-full">{project.type}</span>
          <div className="p-3 bg-gradient-to-br from-[#0F4C81] to-blue-600 text-white border border-transparent shadow-md shadow-blue-900/20 rounded-2xl transition-all duration-300 shrink-0 group-hover:scale-110 dark:bg-none dark:bg-white/5 dark:text-gray-200 dark:border-white/10 dark:shadow-none dark:group-hover:bg-blue-600">
            <ArrowUpRight size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"/>
          </div>
        </div>

        <h4 className="text-2xl md:text-4xl font-black text-[#0F4C81] dark:text-white mb-6 transition-colors tracking-tighter">{project.name}</h4>
        <p className="text-[#475569] dark:text-gray-400 text-base md:text-lg mb-10 sm:mb-12 leading-relaxed max-w-sm">{project.desc}</p>

        <div className="mt-auto pt-8 border-t border-[#E2E8F0] dark:border-white/5 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-black uppercase tracking-[0.25em] sm:tracking-[0.4em] text-[#475569] group-hover:text-[#0F4C81] dark:text-gray-400 dark:group-hover:text-white transition-colors">
            {category === 'documentation' ? 'Preview' : 'Explore'}
          </span>

          {category === 'tech' ? (
            liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-[#0F4C81] to-blue-700 text-white text-[11px] font-bold uppercase tracking-wider shadow-md shadow-blue-900/20 hover:shadow-lg hover:-translate-y-0.5 transition-all dark:bg-none dark:bg-blue-600 dark:text-white dark:hover:bg-blue-700 dark:shadow-none"
              >
                <span>Live Preview</span>
                <ArrowUpRight size={14} />
              </a>
            ) : (
              <span
                className="inline-flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-xl bg-[#FAF9F6] border border-dashed border-[#0F4C81]/30 text-[#475569] dark:bg-white/5 dark:border-blue-500/40 dark:text-blue-300 text-[11px] font-bold uppercase tracking-wider"
              >
                <span>Live Preview</span>
                <ArrowUpRight size={14} />
              </span>
            )
          ) : (
            <div className="flex flex-wrap items-center gap-2" onClick={(e) => e.stopPropagation()}>
              {docFiles.length > 0 ? (
                docFiles.map((file, idx) => (
                  <a
                    key={idx}
                    href={file.url}
                    download
                    title={file.label}
                    className="inline-flex items-center space-x-2 max-w-full sm:max-w-[190px] px-3 py-2 rounded-xl bg-[#0F4C81]/10 border border-[#0F4C81]/20 text-[#0F4C81] text-[11px] font-bold hover:bg-[#0F4C81] hover:text-white transition-colors dark:bg-blue-500/15 dark:border-blue-500/30 dark:text-blue-300 dark:hover:bg-blue-600"
                  >
                    <FileText size={13} className="shrink-0" />
                    <span className="truncate">{file.label}</span>
                  </a>
                ))
              ) : (
                <span
                  title="Document file slot — add PDF paths to files: [] in documentationProjects"
                  className="w-8 h-8 rounded-full bg-[#0F4C81]/5 border border-[#0F4C81]/15 flex items-center justify-center dark:bg-white/5 dark:border-white/10"
                >
                  <FileText size={13} className="text-[#0F4C81] dark:text-blue-300" />
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Modal = ({ isOpen, onClose, project }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = project ? [
    project.modalImage || project.image,
    ...(project.detailImages || [])
  ].filter(Boolean) : [];

  const liveUrl = project ? (project.liveLink || project.link || '') : '';
  const isDocProject = !!(project && Array.isArray(project.files));
  const docFiles = getDocFiles(project);

  useEffect(() => {
    if (isOpen) setCurrentSlide(0);
  }, [isOpen, project]);

  useEffect(() => {
    if (!isOpen || slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isOpen, slides.length]);

  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10">
      <div 
        className="absolute inset-0 bg-[#1E293B]/50 backdrop-blur-sm dark:bg-black/95 dark:backdrop-blur-xl transition-opacity duration-300"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-5xl bg-gradient-to-b from-white via-white to-[#EFF6FF] dark:bg-none dark:bg-[#0d0d0f] border border-[#D8E4F8] dark:border-white/10 rounded-[40px] overflow-hidden shadow-2xl shadow-blue-900/25 dark:shadow-2xl transform transition-all animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto">
        <button 
          onClick={onClose}
          aria-label="Close project preview"
          className="absolute top-8 right-8 z-10 p-3 bg-white text-[#1E293B] hover:bg-[#E2E8F0] rounded-full transition-colors border border-[#E2E8F0] shadow-sm dark:bg-black/50 dark:hover:bg-white/10 dark:text-white dark:border-white/10 dark:shadow-none dark:backdrop-blur-md"
        >
          <X size={24} />
        </button>
        
        <div className="p-6 md:p-16">
          <div className="max-w-4xl mx-auto">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#0F4C81]/10 border border-[#0F4C81]/20 dark:bg-blue-500/10 dark:border-blue-500/20 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F4C81] dark:bg-blue-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-[#0F4C81] dark:text-blue-400">{project.type}</span>
              </div>
              
              <h2 className="text-3xl md:text-6xl font-black text-[#0F4C81] dark:text-white mb-8 leading-tight tracking-tighter">{project.name}</h2>
              
              <div className="space-y-8">
                <p className="text-base md:text-xl text-[#1E293B] dark:text-gray-400 leading-relaxed font-medium">
                  {project.longDesc || project.desc}
                </p>
                
                {/* Project Image Section */}
                <div className="rounded-3xl overflow-hidden border border-[#D8E4F8] bg-white shadow-xl shadow-blue-900/10 dark:border-white/10 dark:bg-white/5 dark:shadow-none aspect-[4/3] md:aspect-video relative group mt-8">
                    {slides.map((slide, index) => (
                      <div 
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                          index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                        }`}
                      >
                        <img 
                            src={slide} 
                            alt={`${project.name} slide ${index + 1}`} 
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      </div>
                    ))}
                    
                    {/* Slider Indicators */}
                    {slides.length > 1 && (
                      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
                        {slides.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={() => setCurrentSlide(idx)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              idx === currentSlide ? 'bg-[#F59E0B] dark:bg-blue-500 w-8' : 'bg-white/80 hover:bg-white dark:bg-white/30 dark:hover:bg-white w-2'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                </div>
              </div>
            </div>
            
            {!isDocProject && liveUrl && (
              <div className="mt-10">
                <a 
                  href={liveUrl} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-4 px-10 py-5 bg-gradient-to-r from-[#0F4C81] to-blue-700 text-white font-black rounded-[24px] transition-all transform hover:-translate-y-1 shadow-xl shadow-blue-900/25 hover:shadow-2xl dark:bg-none dark:bg-white dark:text-black dark:hover:bg-blue-600 dark:hover:text-white dark:shadow-none group"
                >
                  <span className="uppercase tracking-widest text-xs">Live Preview</span>
                  <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
            )}

            {isDocProject && (
              <div className="mt-10">
                <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#0F4C81] dark:text-blue-500 mb-5 flex items-center space-x-2">
                  <FileText size={16} />
                  <span>Documentation Files</span>
                </h4>
                {docFiles.length > 0 ? (
                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
                    {docFiles.map((file, idx) => (
                      <a
                        key={idx}
                        href={file.url}
                        download
                        className="group inline-flex items-center justify-between space-x-5 px-6 py-4 bg-gradient-to-r from-[#0F4C81] to-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-900/25 hover:shadow-xl hover:-translate-y-0.5 transition-all dark:bg-none dark:bg-white dark:text-black dark:hover:bg-blue-600 dark:hover:text-white dark:shadow-none"
                      >
                        <span className="text-sm font-bold">{file.label}</span>
                        <Download size={18} className="shrink-0" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-dashed border-[#CBD5E1] text-sm text-[#475569] font-medium dark:bg-white/5 dark:border-white/15 dark:text-gray-400">
                    Document files coming soon.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-40 p-3 bg-[#0F4C81] backdrop-blur-md border border-transparent text-white rounded-full shadow-lg shadow-blue-900/25 hover:bg-[#0D3E6B] transition-all duration-500 transform hover:-translate-y-1 dark:bg-white/5 dark:border-blue-500/50 dark:text-white dark:shadow-2xl dark:hover:bg-white/20 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
    >
      <ArrowUp size={20} />
    </button>
  );
};

// --- Main App ---

export default function App() {
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return window.localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
    } catch (e) {
      return 'dark';
    }
  });

  useEffect(() => setHeroRevealed(true), []);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      window.localStorage.setItem('theme', next);
    } catch (e) {
      // Ignore storage errors (e.g. sandboxed iframes)
    }
  };

  useEffect(() => {
    // Set browser tab icon
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = Y;
  }, []);

  // TECH CATEGORY: paste each live preview URL into its liveLink string (keep https://...)
  const techProjects = [
    {
      name: "Task Sync",
      type: "Web Development",
      desc: "Project management platform for class projects and teamwork.",
      image: Tech1,
      modalImage: Tech1,
      liveLink: ""
    },
    {
      name: "Alem Habesha",
      type: "Web Development",
      desc: "Online storefront for the Alem Habesha clothing collection.",
      image: Tech2,
      modalImage: Tech2,
      liveLink: ""
    },
    {
      name: "LeBete",
      type: "Web Development",
      desc: "Online grocery storefront for LeBete featuring vegetables and fruit.",
      image: Tech3,
      modalImage: Tech3,
      liveLink: ""
    },
    {
      name: "Task Tracker",
      type: "Web Development",
      desc: "Task tracking dashboard with tasks, KPIs, milestones, and progress statuses.",
      image: Tech4,
      modalImage: Tech4,
      liveLink: ""
    },
    {
      name: "Ewnet Solutions",
      type: "Venture Foundation",
      desc: "The central hub for our technology-driven ecosystem, focusing on agile delivery and client scaling.",
      longDesc: "Ewnet Solutions serves as the primary gateway for digital transformation. This platform integrates complex client requirements with streamlined development workflows, ensuring that every solution delivered is both technically sound and business-aligned.",
      link: "https://ewnetsolutions.netlify.app",
      liveLink: "https://ewnetsolutions.netlify.app",
      image: EwnetSolutionLogo,
      modalImage: EwnetS1,
      detailImages: [EwnetS2, EwnetS3]
    },
    {
      name: "UI Design & Graphics",
      type: "Creative Design",
      desc: "Compelling visual narratives and intuitive interfaces that elevate brand presence.",
      longDesc: "Design is the silent ambassador of your brand. We craft pixel-perfect user interfaces and comprehensive graphic assets—from logos to marketing collateral—that ensure your digital presence is not only functional but unforgettable.",
      image: ui1,
      modalImage: ui1,
      detailImages: [ui2, Alemhabesha, Img3, Img4, cover, nova],
      liveLink: ""
    }
  ];

  // DOCUMENTATION RELATED: put your PDF/files in public/documents/ and list them in each files: [] array.
  // Each item in files can be a simple path string "/documents/file.pdf" or { label: "Button Label", url: "/documents/file.pdf" }.
  const documentationProjects = [
    {
      name: "Ben's Company Profile",
      type: "Company Profile",
      desc: "Company profile prepared for Ben's.",
      image: Bens,
      modalImage: Bens,
      files: []
    },
    {
      name: "Ben's Business Proposal",
      type: "Business Proposal",
      desc: "Business proposal prepared for Ben's.",
      image: Bensp,
      modalImage: Bensp,
      files: []
    },
    {
      name: "Telemedicine Business Proposal",
      type: "Business Proposal",
      desc: "Telemedicine proposal for GIZE PLC on healthcare access for women in rural Africa — prepared by Ewnet Solutions.",
      image: Telemedicine,
      modalImage: Telemedicine,
      files: []
    },
    {
      name: "YesI Clothing Business Plan",
      type: "Business Plan",
      desc: "Business plan prepared for YesI Clothing.",
      image: Yesi,
      modalImage: Yesi,
      files: []
    }
  ];

  const handleOpenProject = (proj) => {
    setSelectedProject(proj);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#FFF7ED] dark:bg-none dark:bg-[#0a0a0b] text-[#1E293B] dark:text-gray-300 selection:bg-[#0F4C81] selection:text-white font-sans scroll-smooth transition-colors duration-300">
      <Nav theme={theme} onToggleTheme={toggleTheme} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-32 pb-16 overflow-hidden bg-gradient-to-b from-white via-[#EFF6FF] to-[#F8FAFC] dark:bg-none dark:bg-transparent transition-colors duration-300">
        <div className="absolute top-0 left-0 w-full h-full opacity-100 dark:opacity-30 pointer-events-none transition-opacity duration-300">
          {/* Light-mode decoration: soft colour wash + subtle dot grid (dark keeps its original glows below) */}
          <div aria-hidden="true" className="absolute inset-0 dark:hidden">
            <div className="absolute -top-32 -left-32 w-[480px] h-[480px] bg-blue-400/25 rounded-full blur-[130px]" />
            <div className="absolute top-1/3 -right-32 w-[440px] h-[440px] bg-amber-300/30 rounded-full blur-[130px]" />
            <div className="absolute bottom-0 left-1/3 w-[380px] h-[380px] bg-indigo-300/20 rounded-full blur-[120px]" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 dark:hidden opacity-50" style={{ backgroundImage: 'radial-gradient(circle, rgba(15,76,129,0.13) 1px, transparent 1px)', backgroundSize: '26px 26px' }} />
          <div className="hidden dark:block absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[150px] animate-pulse" />
          <div className="hidden dark:block absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-900 rounded-full blur-[150px]" />
          <div className="hidden dark:block absolute top-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className={`max-w-5xl transition-all duration-1000 transform ${heroRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="inline-flex items-center space-x-3 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-[#CBDBF5] mb-8 shadow-lg shadow-blue-900/10 dark:bg-white/10 dark:border-white/20 dark:shadow-xl dark:backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0F4C81] dark:bg-blue-500 shadow-[0_0_0_3px_rgba(15,76,129,0.18)] dark:shadow-[0_0_15px_rgba(59,130,246,0.8)]" />
              <span className="text-[10px] uppercase tracking-[0.4em] font-black text-[#475569] dark:text-white">Technology Entrepreneur · Product Builder</span>
            </div>
            
            <h1 className="text-5xl md:text-9xl font-black text-[#0F4C81] dark:text-white tracking-tighter mb-8 leading-[0.9] md:leading-[0.85] uppercase">
              Yabsra <br />
              <span className="bg-gradient-to-r from-[#0F4C81] via-blue-600 to-indigo-600 bg-clip-text text-transparent dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-blue-400 dark:via-indigo-400 dark:to-blue-600">Yihenew</span>
            </h1>

            <h2 className="text-xl md:text-4xl font-bold text-[#1E293B] dark:text-gray-200 mb-8 tracking-tight">
              {"Computer Science & Management | AI, Data & Digital Solutions"}
            </h2>
            
            <p className="text-base md:text-xl text-[#475569] dark:text-gray-400 mb-10 max-w-3xl leading-relaxed font-medium">
              Building technology and business solutions that make a real difference in Ethiopia and across Africa.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-5 lg:gap-8">
              <a href="#portfolio" className="px-10 py-4 bg-gradient-to-r from-[#0F4C81] to-blue-700 text-white border border-transparent font-black rounded-2xl transition-all duration-300 text-center uppercase tracking-widest text-sm shadow-xl shadow-blue-900/25 hover:shadow-2xl hover:-translate-y-0.5 dark:bg-none dark:bg-white dark:text-black dark:border-white/10 dark:hover:bg-blue-600 dark:hover:text-white dark:shadow-2xl">
                View Portfolio
              </a>
              <a href="#contact" className="px-10 py-4 bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#1E293B] border border-transparent font-black rounded-2xl transition-all duration-300 flex items-center justify-center space-x-3 uppercase tracking-widest text-sm shadow-lg shadow-amber-600/30 hover:shadow-xl hover:-translate-y-0.5 dark:bg-none dark:bg-white/5 dark:text-white dark:border-white/10 dark:hover:bg-white/10 dark:shadow-none">
                <span>Contact Me</span>
                <ChevronRight size={18} />
              </a>
              <a href="/Yabsra-Yihenew-CV.pdf" download className="px-10 py-4 bg-white/90 backdrop-blur-md text-[#1E293B] border border-[#CBDBF5] font-black rounded-2xl hover:border-blue-300 hover:text-[#0F4C81] transition-all duration-300 flex items-center justify-center space-x-3 uppercase tracking-widest text-sm shadow-lg shadow-blue-900/10 hover:shadow-xl hover:-translate-y-0.5 dark:bg-white/5 dark:text-white dark:border-white/10 dark:hover:bg-blue-500/20 dark:hover:border-blue-500/40 dark:shadow-none">
                <span>Download CV</span>
                <Download size={18} className="text-[#0F4C81] dark:text-blue-400" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About & Education Section */}
      <section id="about" className="!py-44 bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-white dark:bg-none dark:bg-[#0d0d0f] relative overflow-hidden transition-colors duration-300">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="lg:col-span-2 pl-6 md:pl-12 lg:pl-20">
              <SectionHeading title="Engineering Excellence & Strategic Vision" subtitle="About Me" />
              <div className="space-y-6 text-base md:text-lg leading-relaxed font-medium">
                <p className="text-[#1E293B] dark:text-gray-400">
                  Computer Science and Management graduate building AI, data and digital solutions for Ethiopia and Africa. A fast learner who wants to make a real difference.
                </p>
                <p className="text-[#1E293B] dark:text-gray-400">
                  I've worked across IT, machine learning research, UI/UX design and business development. That mix lets me see a problem from both sides: what can be built, and whether it will work for the people and the business behind it.
                </p>
                <p className="text-[#1E293B] dark:text-gray-400">
                  I learn fast by doing the work, asking questions and improving each time, and I want to put what I learn into solutions that last.
                </p>
                
                <div className="grid sm:grid-cols-2 !gap-8 pt-8">
                  <div className="relative overflow-hidden !p-8 sm:!p-10 md:!p-12 !rounded-3xl dark:!rounded-[18px] !bg-white dark:!bg-white/[0.02] border !border-[#D8E4F8] dark:!border-white/[0.06] shadow-[0_12px_35px_rgba(15,76,129,0.10)] dark:shadow-none hover:shadow-[0_22px_50px_rgba(15,76,129,0.17)] transition-all duration-300 min-h-[300px]">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0F4C81] via-blue-500 to-[#F59E0B] dark:hidden" />
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0F4C81] to-blue-600 text-white shadow-lg shadow-blue-900/20 dark:bg-none dark:bg-blue-500/10 border border-transparent dark:border-blue-500/20 dark:text-blue-400 flex items-center justify-center mb-5">
                      <GraduationCap className="text-white dark:text-blue-400" size={24} />
                    </div>
                    <h5 className="text-[#0F4C81] dark:text-white font-bold mb-3">Education</h5>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-black uppercase tracking-wider text-[#475569] dark:text-gray-400">Science</p>
                        <p className="text-sm font-semibold text-[#1E293B] dark:text-white mt-1">B.Sc. in Computer Science</p>
                        <p className="text-xs text-[#475569] dark:text-gray-400 mt-1">CGPA - 3.67</p>
                      </div>
                      <div>
                        <p className="text-xs font-black uppercase tracking-wider text-[#475569] dark:text-gray-400">Business</p>
                        <p className="text-sm font-semibold text-[#1E293B] dark:text-white mt-1">B.A. in Management</p>
                        <p className="text-xs text-[#475569] dark:text-gray-400 mt-1">CGPA - 3.15</p>
                      </div>
                    </div>
                  </div>
                  <div className="relative overflow-hidden !p-8 sm:!p-10 md:!p-12 !rounded-3xl dark:!rounded-[18px] !bg-white dark:!bg-white/[0.02] border !border-[#D8E4F8] dark:!border-white/[0.06] shadow-[0_12px_35px_rgba(15,76,129,0.10)] dark:shadow-none hover:shadow-[0_22px_50px_rgba(15,76,129,0.17)] transition-all duration-300 min-h-[300px]">
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0F4C81] via-blue-500 to-[#F59E0B] dark:hidden" />
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0F4C81] to-blue-600 text-white shadow-lg shadow-blue-900/20 dark:bg-none dark:bg-blue-500/10 border border-transparent dark:border-blue-500/20 dark:text-blue-400 flex items-center justify-center mb-5">
                      <Award className="text-white dark:text-blue-400" size={24} />
                    </div>
                    <h5 className="text-[#0F4C81] dark:text-white font-bold mb-3">Key Experience</h5>
                    <ul className="text-xs text-[#475569] dark:text-gray-400 space-y-3 leading-relaxed">
                      <li className="flex items-start space-x-2">
                        <span className="w-1 h-1 bg-[#0F4C81] dark:bg-blue-500 rounded-full mt-1.5 shrink-0" />
                        <span>Founder of <strong className="text-[#0F4C81] dark:text-gray-200">Ewnet Solutions</strong></span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-1 h-1 bg-[#0F4C81] dark:bg-blue-500 rounded-full mt-1.5 shrink-0" />
                        <span>IT Specialist & Systems Developer</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-1 h-1 bg-[#0F4C81] dark:bg-blue-500 rounded-full mt-1.5 shrink-0" />
                        <span>Business Development Architect</span>
                      </li>
                      <li className="flex items-start space-x-2">
                        <span className="w-1 h-1 bg-[#0F4C81] dark:bg-blue-500 rounded-full mt-1.5 shrink-0" />
                        <span>Graphics, Product Design & UI/UX</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

          {/* Quote card placed under Identity section (full-width) */}
          <div className="mt-16 w-full">
            <div className="container mx-auto px-6">
              <div className="p-10 md:p-14 rounded-[40px] bg-white border border-[#CBDBF5] dark:bg-transparent dark:bg-gradient-to-br dark:from-blue-600/10 dark:to-transparent dark:border-white/5 relative group overflow-hidden shadow-[0_20px_55px_rgba(15,76,129,0.12)] dark:shadow-2xl hover:shadow-[0_28px_65px_rgba(15,76,129,0.18)] transition-all duration-300 max-w-4xl mx-auto w-full">
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-blue-100/80 via-white/30 to-amber-100/80 dark:hidden" />
                <div className="absolute top-0 right-0 p-8 text-[#0F4C81] dark:text-blue-500 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Cpu size={120} />
                </div>
                <blockquote className="text-2xl md:text-3xl font-bold text-[#0F4C81] dark:text-white leading-tight tracking-tight relative z-10 italic text-center">
                  "I build the bridge between great ideas and the technology that makes them real."
                </blockquote>
              </div>
            </div>
          </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="!py-44 bg-gradient-to-b from-white via-[#F8FAFC] to-[#EFF6FF] dark:bg-none dark:bg-[#0a0a0b] relative overflow-hidden transition-colors duration-300">
        <div className="container mx-auto px-6">
          <SectionHeading title="Work Experience" subtitle="Experience" centered />
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute left-[9px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#0F4C81]/50 via-blue-400/60 to-[#F59E0B]/60 dark:bg-none dark:bg-white/10" aria-hidden="true" />
            <div className="space-y-12">
              {experiences.map((entry) => (
                <ExperienceItem
                  key={`${entry.title}-${entry.dates}`}
                  title={entry.title}
                  organisation={entry.organisation}
                  dates={entry.dates}
                  bullets={entry.bullets}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section id="focus" className="!py-44 bg-gradient-to-b from-[#FFFBEB]/80 via-[#F8FAFC] to-[#EFF6FF] dark:bg-none dark:bg-transparent transition-colors duration-300">
        <div className="container mx-auto px-6">
          <SectionHeading title="Core Competencies" subtitle="Focus" centered />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 !gap-6 md:!gap-8">
            <FocusCard 
              icon={Layers} 
              title="Product Engineering" 
              description="Building scalable web platforms using modern tech stacks and resilient cloud architectures." 
              delay={100}
            />
            <FocusCard 
              icon={FileText} 
              title="Business Development" 
              description="Crafting high-impact business proposals, professional company profiles, and strategic growth blueprints." 
              delay={200}
            />
            <FocusCard 
              icon={Palette} 
              title="UI/UX & Graphics" 
              description="Creating high-fidelity, functional experiences and visual brand identities that prioritize clarity and user conversions." 
              delay={300}
            />
            <FocusCard 
              icon={BarChart3} 
              title="Market Strategy" 
              description="Aligning product roadmaps with business objectives and long-term venture scaling." 
              delay={400}
            />
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="!py-44 bg-gradient-to-b from-white via-[#F8FAFC] to-[#FFFBEB]/70 dark:bg-none dark:bg-[#0d0d0f] transition-colors duration-300">
        <div className="container mx-auto px-6">
          <SectionHeading title="Recent Projects" subtitle="Portfolio" />
          {/* Tech Category */}
          <div className="mb-16">
            <div className="flex items-center space-x-4 mb-10">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0F4C81] to-blue-600 border border-transparent shadow-lg shadow-blue-900/20 flex items-center justify-center shrink-0 dark:bg-none dark:bg-blue-500/10 dark:border-blue-500/20 dark:shadow-none">
                <Code className="text-white dark:text-blue-400" size={24} />
              </div>
              <h3 className="text-2xl md:text-4xl font-bold text-[#0F4C81] dark:text-white tracking-tight">Tech Category</h3>
            </div>
            <div data-category="tech" className="grid md:grid-cols-2 !gap-8 md:!gap-12">
              {techProjects.map((proj) => (
                <ProjectCard key={proj.name} project={proj} category="tech" onOpen={handleOpenProject} />
              ))}
            </div>
          </div>

          {/* Documentation Related */}
          <div className="mt-28 pt-20 border-t border-[#E2E8F0] dark:border-white/5">
            <div className="flex items-center space-x-4 mb-10">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0F4C81] to-blue-600 border border-transparent shadow-lg shadow-blue-900/20 flex items-center justify-center shrink-0 dark:bg-none dark:bg-blue-500/10 dark:border-blue-500/20 dark:shadow-none">
                <FileText className="text-white dark:text-blue-400" size={24} />
              </div>
              <h3 className="text-2xl md:text-4xl font-bold text-[#0F4C81] dark:text-white tracking-tight">Documentation Related</h3>
            </div>
            <div data-category="documentation" className="grid md:grid-cols-2 !gap-8 md:!gap-12">
              {documentationProjects.map((proj) => (
                <ProjectCard key={proj.name} project={proj} category="documentation" onOpen={handleOpenProject} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="!py-44 bg-gradient-to-b from-[#EFF6FF] via-white to-[#FFFBEB]/80 dark:bg-none dark:bg-transparent relative overflow-hidden text-center transition-colors duration-300">
        <div className="container mx-auto px-6">
          <div className="mx-auto mb-8 w-20 h-20 rounded-[28px] bg-gradient-to-br from-[#0F4C81] to-blue-600 border border-transparent shadow-xl shadow-blue-900/25 dark:bg-none dark:bg-blue-500/10 dark:border-blue-500/20 dark:shadow-none flex items-center justify-center">
            <Rocket className="text-white dark:text-blue-500" size={40} />
          </div>
          <SectionHeading title="The Long Game" subtitle="Vision" centered />
          <div className="max-w-3xl mx-auto space-y-8">
            <p className="text-xl md:text-2xl text-[#475569] dark:text-gray-400 font-medium leading-relaxed italic">
              "My ambition is to build with purpose and think beyond one discipline, creating clarity today while shaping long-term impact for people, businesses, and communities."
            </p>
            <div className="flex justify-center items-center space-x-6">
              <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-white/10" />
              <div className="text-[#0F4C81] dark:text-white font-black uppercase tracking-[0.3em] text-[10px]">Build · Scale · Impact</div>
              <div className="h-px flex-1 bg-[#E2E8F0] dark:bg-white/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <footer id="contact" className="!py-44 border-t border-[#D8E4F8] bg-gradient-to-b from-white via-[#F8FAFC] to-[#DBEAFE]/80 dark:bg-transparent dark:bg-gradient-to-b dark:from-transparent dark:to-blue-500/10 dark:border-white/5 transition-colors duration-300">
        <div className="container mx-auto px-6 text-center">
          <SectionHeading title="Let's Build Something" subtitle="Contact" centered />
          <p className="text-lg md:text-xl text-[#475569] dark:text-gray-400 mb-12 max-w-2xl mx-auto font-medium">
            Open to strategic partnerships, global collaborations, and ambitious ventures.
          </p>
          
          <div className="flex flex-col items-center space-y-10 mb-24">
            <a 
              href="mailto:yabsrayihenew2@gmail.com" 
              className="group flex items-center space-x-4 px-12 py-5 bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#1E293B] border border-transparent font-black rounded-3xl transition-all duration-300 transform hover:-translate-y-2 shadow-xl shadow-amber-600/30 hover:shadow-2xl uppercase tracking-[0.2em] text-sm dark:bg-none dark:bg-white dark:text-black dark:border-white/10 dark:hover:bg-blue-600 dark:hover:text-white dark:shadow-2xl dark:shadow-blue-500/20"
            >
              <Mail size={24} />
              <span>Email Me</span>
            </a>

            <div className="flex items-center space-x-10">
              {[
                { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/yabsra-yihenew-07ab96174/" },
                { icon: Github, label: "GitHub", href: "https://github.com/Yabsra-Yihenew" },
                { icon: Phone, label: "Call", href: "tel:0911365411" },
                { icon: MessageSquare, label: "WhatsApp", href: "https://wa.me/qr/MQTNL2XXYSYNC1" }
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.href} 
                  target={item.label === "Call" ? undefined : "_blank"}
                  rel={item.label === "Call" ? undefined : "noopener noreferrer"}
                  aria-label={item.label}
                  className="text-[#475569] hover:text-[#0F4C81] dark:text-gray-400 dark:hover:text-blue-500 transition-all duration-300 transform hover:scale-125" 
                  title={item.label}
                >
                  <item.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-8 border-t border-[#D8E4F8] dark:border-white/5">
            <div className="flex flex-col items-center space-y-4 text-[#1E293B] dark:text-gray-400 font-medium pb-6">
              <a
                href="mailto:yabsrayihenew2@gmail.com"
                aria-label="Email Yabsra Yihenew at yabsrayihenew2@gmail.com"
                title="Email me"
                className="group inline-flex items-center space-x-3 px-5 py-2.5 rounded-full bg-white/80 dark:bg-white/5 border border-[#D8E4F8] dark:border-white/10 shadow-sm dark:shadow-none hover:shadow-md hover:-translate-y-0.5 hover:text-[#0F4C81] dark:hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81] dark:focus-visible:ring-blue-400"
              >
                <Mail size={18} className="shrink-0 text-[#0F4C81] dark:text-blue-500 transition-transform duration-300 group-hover:scale-110" />
                <span>yabsrayihenew2@gmail.com</span>
              </a>
              <a
                href="tel:0911365411"
                aria-label="Call Yabsra Yihenew at 0911365411"
                title="Call me"
                className="group inline-flex items-center space-x-3 px-5 py-2.5 rounded-full bg-white/80 dark:bg-white/5 border border-[#D8E4F8] dark:border-white/10 shadow-sm dark:shadow-none hover:shadow-md hover:-translate-y-0.5 hover:text-[#0F4C81] dark:hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81] dark:focus-visible:ring-blue-400"
              >
                <Phone size={18} className="shrink-0 text-[#0F4C81] dark:text-blue-500 transition-transform duration-300 group-hover:scale-110" />
                <span>0911365411</span>
              </a>
              <a
                href="https://www.linkedin.com/in/yabsra-yihenew-07ab96174/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Yabsra Yihenew on LinkedIn"
                title="Yabsra Yihenew on LinkedIn"
                className="group inline-flex items-center space-x-3 px-5 py-2.5 rounded-full bg-white/80 dark:bg-white/5 border border-[#D8E4F8] dark:border-white/10 shadow-sm dark:shadow-none hover:shadow-md hover:-translate-y-0.5 hover:text-[#0F4C81] dark:hover:text-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81] dark:focus-visible:ring-blue-400"
              >
                <Linkedin size={18} className="shrink-0 text-[#0F4C81] dark:text-blue-500 transition-transform duration-300 group-hover:scale-110" />
                <span>Yabsra Yihenew</span>
              </a>
            </div>
            <div className="text-[11px] uppercase tracking-[0.5em] text-[#475569] dark:text-gray-400 font-black">
              &copy; 2026 
            </div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#475569] dark:text-gray-400 font-bold">
              Developed by <a href="https://ewnetsolutions.netlify.app" target="_blank" rel="noopener noreferrer" className="text-[#0F4C81] hover:text-[#0F4C81] dark:text-blue-500 dark:hover:text-white transition-colors border-b border-[#0F4C81]/30 dark:border-blue-500/30">Ewnet Solutions</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal Overlay */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        project={selectedProject} 
      />
      
      <ScrollToTop />
    </div>
  );
}
