import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { slides } from "@/lib/slides";
import { cn } from "@/lib/utils";
import { 
  ChevronLeft, 
  ChevronRight, 
  ExternalLink, 
  Github, 
  Terminal as TerminalIcon,
  Database,
  Globe,
  Server,
  Cloud,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Bot,
  MessageCircle
} from "lucide-react";
import QRCode from "react-qr-code";
import bgImage from "@assets/generated_images/dark_cyber_aesthetic_background_with_neon_gradients.png";
import profilePhoto from "@assets/photo_2025-11-19_18-16-52_1763625426077.jpg";

// --- Components for different slide types ---

const CoverSlide = ({ slide }: { slide: any }) => (
  <div className="flex flex-col items-center justify-center h-full text-center space-y-8">
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: "backOut" }}
    >
      <div className="w-24 h-24 bg-primary/20 rounded-2xl flex items-center justify-center mb-8 border border-primary/30 shadow-[0_0_30px_-5px_var(--color-primary)]">
        <slide.icon className="w-12 h-12 text-primary" />
      </div>
    </motion.div>
    
    <motion.h1 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="text-6xl md:text-8xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-primary-foreground to-white/70"
    >
      {slide.title}
    </motion.h1>
    
    <motion.p 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="text-xl md:text-2xl text-muted-foreground font-mono max-w-2xl"
    >
      {slide.subtitle}
    </motion.p>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8, duration: 1, repeat: Infinity, repeatType: "reverse" }}
      className="absolute bottom-12 text-sm text-muted-foreground"
    >
      Нажмите Пробел или →
    </motion.div>
  </div>
);

const ProfileSlide = ({ slide }: { slide: any }) => (
  <div className="flex flex-col md:flex-row items-center justify-center h-full gap-12 p-8">
    <div className="w-full md:w-1/2 space-y-6">
      <div className="flex items-center gap-8 mb-6">
        <div className="w-40 md:w-52 aspect-[4/5] shrink-0 rounded-2xl overflow-hidden border-2 border-primary/50 shadow-[0_0_20px_-5px_var(--color-primary)]">
           <img src={profilePhoto} alt="Speaker" className="w-full h-full object-cover" />
        </div>
        <div>
           <h2 className="text-4xl font-bold text-primary">{slide.title}</h2>
           <p className="text-xl text-muted-foreground mt-2">{slide.data.role}</p>
        </div>
      </div>
      
      <div className="space-y-4 text-lg">
        <div className="p-4 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
          <span className="text-primary font-mono text-sm block mb-1">Stats</span>
          <span>{slide.data.experience}</span>
        </div>
        <div className="p-4 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
          <span className="text-primary font-mono text-sm block mb-1">Background</span>
          <span className="text-sm md:text-base">{slide.data.background}</span>
        </div>
        <div className="p-4 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
          <span className="text-primary font-mono text-sm block mb-1">History</span>
          <div className="flex gap-2 flex-wrap">
            {slide.data.companies.map((c: string) => (
              <span key={c} className="px-2 py-1 bg-white/10 rounded text-sm">{c}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
    <div className="w-full md:w-1/2">
      <div className="bg-gradient-to-br from-primary/20 to-blue-500/20 p-8 rounded-3xl border border-white/10 shadow-2xl">
        <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Bot className="w-6 h-6" />
          {slide.data.project.name}
        </h3>
        <p className="text-muted-foreground mb-6">{slide.data.project.desc}</p>
        <a 
          href={slide.data.project.link} 
          target="_blank"
          className="inline-flex items-center text-primary hover:underline"
        >
          {slide.data.project.link} <ExternalLink className="w-4 h-4 ml-2" />
        </a>
      </div>
    </div>
  </div>
);

const TimelineSlide = ({ slide }: { slide: any }) => (
  <div className="h-full flex flex-col justify-center p-8">
    <h2 className="text-4xl font-bold text-center mb-16">{slide.title}</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {slide.items.map((item: any, i: number) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.2 }}
          className="relative p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors group"
        >
          <div className="absolute -top-4 left-6 bg-background px-2 text-primary font-mono text-xl font-bold border border-primary/30 rounded">
            0{i + 1}
          </div>
          <h3 className="text-xl font-bold mb-4 mt-2">{item.phase}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
          {i < slide.items.length - 1 && (
            <ArrowRight className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 w-8 h-8 text-white/20 z-10" />
          )}
        </motion.div>
      ))}
    </div>
  </div>
);

const GridSlide = ({ slide }: { slide: any }) => (
  <div className="h-full flex flex-col justify-center p-8">
    <h2 className="text-4xl font-bold text-center mb-16">{slide.title}</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
      {slide.items.map((item: string, i: number) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          className={cn(
            "p-6 rounded-xl border border-white/10 flex items-center justify-center text-center font-semibold text-lg hover:scale-105 transition-transform cursor-default",
            item.includes("Cursor") ? "bg-primary/20 border-primary/50 shadow-[0_0_20px_-5px_var(--color-primary)]" : "bg-white/5 hover:bg-white/10"
          )}
        >
          {item}
        </motion.div>
      ))}
    </div>
  </div>
);

const ListSlide = ({ slide }: { slide: any }) => (
  <div className="h-full flex flex-col md:flex-row items-center justify-center gap-12 p-8">
    <div className="w-full md:w-1/3 flex justify-center">
      <div className="w-48 h-48 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center border border-white/10 animate-pulse">
        <slide.icon className="w-24 h-24 text-white/80" />
      </div>
    </div>
    <div className="w-full md:w-2/3 max-w-2xl">
      <h2 className="text-4xl font-bold mb-8">{slide.title}</h2>
      <ul className="space-y-6">
        {slide.items.map((item: string, i: number) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
            className="flex items-start gap-4 text-xl"
          >
            <CheckCircle2 className="w-6 h-6 text-primary mt-1 shrink-0" />
            <span>{item}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  </div>
);

const CardsSlide = ({ slide }: { slide: any }) => (
  <div className="h-full flex flex-col justify-center p-8">
    <h2 className="text-4xl font-bold text-center mb-12 text-destructive/90">{slide.title}</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto overflow-y-auto max-h-[70vh] px-4">
      {slide.items.map((item: string, i: number) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-6 bg-red-950/20 border border-red-500/20 rounded-xl hover:bg-red-950/30 transition-colors"
        >
          <XCircle className="w-8 h-8 text-red-500 mb-4" />
          <p className="text-lg">{item}</p>
        </motion.div>
      ))}
    </div>
  </div>
);

const QuoteSlide = ({ slide }: { slide: any }) => (
  <div className="h-full flex flex-col items-center justify-center p-8 text-center">
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="max-w-4xl p-12 bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-3xl backdrop-blur-md"
    >
      <slide.icon className="w-16 h-16 mx-auto mb-8 text-primary" />
      <h2 className="text-4xl md:text-5xl font-bold mb-12">{slide.title}</h2>
      <div className="grid gap-8 text-left md:grid-cols-3">
        {slide.items.map((item: string, i: number) => (
          <div key={i} className="flex flex-col gap-4 p-4 rounded-xl bg-white/5">
            <span className="text-4xl font-mono text-white/20">0{i + 1}</span>
            <p className="text-xl font-medium">{item}</p>
          </div>
        ))}
      </div>
    </motion.div>
  </div>
);

const DiagramSlide = ({ slide }: { slide: any }) => {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8">
      <h2 className="text-4xl font-bold mb-16">{slide.title}</h2>
      
      {slide.diagramType === "simple-arch" && (
        <div className="flex flex-wrap items-center justify-center gap-8 max-w-5xl">
           <motion.div className="p-8 bg-white/5 border border-white/10 rounded-xl flex flex-col items-center gap-4 w-40">
             <TerminalIcon className="w-8 h-8" />
             <span>Dev</span>
           </motion.div>
           <ArrowRight className="text-muted-foreground animate-pulse" />
           <motion.div className="p-8 bg-white/5 border border-white/10 rounded-xl flex flex-col items-center gap-4 w-40">
             <Server className="w-8 h-8" />
             <span>SSH</span>
           </motion.div>
           <ArrowRight className="text-muted-foreground animate-pulse" />
           <motion.div className="p-8 bg-white/5 border border-white/10 rounded-xl flex flex-col items-center gap-4 w-40">
             <Globe className="w-8 h-8" />
             <span>Proxy</span>
           </motion.div>
           <ArrowRight className="text-muted-foreground animate-pulse" />
           <motion.div className="p-8 bg-blue-500/20 border border-blue-500/30 rounded-xl flex flex-col items-center gap-4 w-40">
             <MessageCircle className="w-8 h-8 text-blue-400" />
             <span>Telegram</span>
           </motion.div>
        </div>
      )}

      {slide.diagramType === "cicd" && (
        <div className="relative flex flex-col items-center gap-12 w-full max-w-4xl">
           <div className="flex items-center gap-8">
             <motion.div className="p-6 bg-white/5 border border-white/10 rounded-xl">DEV Стенд</motion.div>
             <ArrowRight />
             <motion.div className="p-6 bg-orange-500/10 border border-orange-500/30 rounded-xl">GIT</motion.div>
             <ArrowRight />
             <motion.div className="p-6 bg-white/5 border border-white/10 rounded-xl flex gap-2 items-center">
               <Github className="w-5 h-5" /> Github
             </motion.div>
           </div>
           
           <div className="h-12 w-0.5 bg-white/20 my-2"></div>
           
           <motion.div className="p-8 w-full bg-green-500/10 border border-green-500/30 rounded-xl flex items-center justify-between">
              <div className="flex flex-col gap-2">
                 <span className="font-bold text-green-400">Github Actions</span>
                 <span className="text-sm text-muted-foreground">Build & Deploy Pipeline</span>
              </div>
              <ArrowRight className="text-green-500/50" />
              <div className="flex items-center gap-4">
                <Server className="w-8 h-8" />
                <span className="font-bold">Production Server</span>
              </div>
           </motion.div>
        </div>
      )}
    </div>
  );
};

const BigTextSlide = ({ slide }: { slide: any }) => (
  <div className="h-full flex flex-col items-center justify-center p-8">
     <motion.div
       animate={{ scale: [1, 1.05, 1] }}
       transition={{ duration: 2, repeat: Infinity }}
     >
        <h2 className="text-6xl md:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/20 tracking-tighter">
          {slide.title}
        </h2>
     </motion.div>
     <div className="mt-12 p-6 bg-black/50 rounded-lg font-mono text-green-400 border border-green-900/50 w-full max-w-2xl">
       <p>$ npm run dev</p>
       <p className="opacity-50">Starting development server...</p>
       <p className="opacity-50">Ready in 1337ms</p>
       <p className="animate-pulse">_</p>
     </div>
  </div>
);

const ContactSlide = ({ slide }: { slide: any }) => (
  <div className="h-full flex flex-col items-center justify-center p-8 text-center">
    <h2 className="text-6xl font-bold mb-16">{slide.title}</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
      {slide.links.map((link: any, i: number) => {
        let url = link.value;
        if (link.value.startsWith('@')) {
            url = `https://t.me/${link.value.substring(1)}`;
        } else if (!link.value.includes("http")) {
            url = `https://${link.value}`;
        }
        return (
          <motion.div
             key={i}
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ delay: i * 0.1 }}
             className="flex flex-col items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-primary/50 transition-all group"
          >
            <div className="bg-white p-4 rounded-xl">
              <QRCode value={url} size={150} />
            </div>
            <div className="text-center">
               <span className="block text-lg text-muted-foreground mb-1">{link.label}</span>
               <a 
                 href={url} 
                 target="_blank" 
                 className="text-xl font-mono font-bold text-primary hover:underline"
               >
                 {link.value}
               </a>
            </div>
          </motion.div>
        )
      })}
    </div>
  </div>
);

// --- Main Presentation Component ---

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(c => c + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(c => c - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slide = slides[currentSlide];

  const renderSlideContent = () => {
    switch (slide.type) {
      case "cover": return <CoverSlide slide={slide} />;
      case "profile": return <ProfileSlide slide={slide} />;
      case "timeline": return <TimelineSlide slide={slide} />;
      case "grid": return <GridSlide slide={slide} />;
      case "list": return <ListSlide slide={slide} />;
      case "checklist": return <ListSlide slide={slide} />; // Reuse list
      case "cards": return <CardsSlide slide={slide} />;
      case "quote": return <QuoteSlide slide={slide} />;
      case "diagram": return <DiagramSlide slide={slide} />;
      case "big-text": return <BigTextSlide slide={slide} />;
      case "contact": return <ContactSlide slide={slide} />;
      default: return <div className="flex items-center justify-center h-full">Slide type {slide.type} not implemented</div>;
    }
  };

  return (
    <div className="fixed inset-0 bg-background text-foreground overflow-hidden font-sans selection:bg-primary/30">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40 z-0 pointer-events-none"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-white/5 z-50">
        <motion.div 
          className="h-full bg-primary shadow-[0_0_10px_var(--color-primary)]"
          initial={{ width: "0%" }}
          animate={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Navigation Controls */}
      <div className="fixed bottom-8 right-8 flex gap-4 z-50">
        <button 
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 disabled:opacity-30 transition-colors backdrop-blur-sm cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="p-3 rounded-full bg-primary/20 hover:bg-primary/30 border border-primary/30 text-primary disabled:opacity-30 transition-colors backdrop-blur-sm cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Slide Number */}
      <div className="fixed bottom-8 left-8 font-mono text-sm text-muted-foreground z-50">
        {currentSlide + 1} / {slides.length}
      </div>

      {/* Main Content Area */}
      <main className="relative w-full h-full z-10">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 100 : -100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: direction > 0 ? -100 : 100, scale: 1.05 }}
            transition={{ duration: 0.4, ease: "circOut" }}
            className="w-full h-full"
          >
            {renderSlideContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
