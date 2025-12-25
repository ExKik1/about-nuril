import React, { useState, useEffect } from 'react';
import { 
  Github, Linkedin, Mail, Download, ExternalLink, Code, User, Send, 
  ChevronRight, MessageSquare, Award, X, Monitor, Terminal, Globe, 
  Cpu, Search, Play, Pause, Trash2, Plus, Calculator, Menu 
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

// --- Global Styles for Font & Keyframes ---
const GlobalStyles = () => (
  <style>
    {`
      @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');
      
      html {
        scroll-behavior: smooth;
      }

      body {
        font-family: 'Poppins', sans-serif;
        background-color: #0a0a1a;
        color: #b8b8b8;
        overflow-x: hidden;
        margin: 0;
        padding: 0;
      }

      .glass-panel {
        background: rgba(255, 255, 255, 0.03);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid rgba(255, 255, 255, 0.05);
        box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
      }

      .text-glow {
        text-shadow: 0 0 10px rgba(199, 125, 255, 0.5);
      }

      /* Custom Scrollbar */
      ::-webkit-scrollbar {
        width: 8px;
      }
      ::-webkit-scrollbar-track {
        background: #0a0a1a; 
      }
      ::-webkit-scrollbar-thumb {
        background: #3c096c; 
        border-radius: 4px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: #9d4edd; 
      }
      
      .custom-scrollbar::-webkit-scrollbar {
        width: 4px;
      }
      .custom-scrollbar::-webkit-scrollbar-thumb {
        background: #555;
        border-radius: 4px;
      }

      /* Animations */
      @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
        100% { transform: translateY(0px); }
      }
      .floating-animation {
        animation: float 6s ease-in-out infinite;
      }

      .neon-glow {
        box-shadow: 0 0 20px rgba(157, 78, 221, 0.3);
      }
    `}
  </style>
);

// --- Helpers ---
const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

const handleDownloadCV = () => {
  const cvContent = `
CURRICULUM VITAE
Nama: Nuril Rizqian Ar Ridho
Role: Frontend Developer
Skills: React, JavaScript, Tailwind, Node.js

Pengalaman:
- 2+ Tahun di Web Development
- 9+ Proyek Selesai

Hubungi: nurilrizqian6@gmail.com
  `;
  const blob = new Blob([cvContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = "CV_Nuril_Rizqian.txt";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  alert("CV berhasil didownload! (Versi Simulasi)");
};

// --- Data Dummy ---
const PROJECTS = [
  {
    id: 1,
    title: "Aritmatika Solver",
    desc: "Program ini dirancang untuk mempermudah pengguna dalam menyelesaikan soal-soal Aritmatika secara otomatis.",
    tech: ["Python", "Algorithm"],
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop",
    category: "App",
    type: "CLI Application"
  },
  {
    id: 2,
    title: "AutoChat-Discord",
    desc: "AutoChat adalah solusi otomatisasi untuk mengirim pesan ke saluran Discord secara terjadwal.",
    tech: ["NodeJS", "Discord.js"],
    // Updated image to real Discord logo
    image: "https://logodownload.org/wp-content/uploads/2017/11/discord-logo-1-1.png", 
    category: "Bot",
    featured: true,
    type: "Automation Bot"
  },
  {
    id: 3,
    title: "Buku Catatan",
    desc: "Buku Catatan adalah website yang memungkinkan pengguna untuk membuat, menyimpan, dan mengelola catatan harian.",
    tech: ["React", "Firebase"],
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1000&auto=format&fit=crop",
    category: "Web",
    type: "Web Application"
  },
  {
    id: 4,
    title: "Growtopia-Calculator",
    desc: "Kalkulator profit untuk game Growtopia.",
    tech: ["Javascript", "HTML/CSS"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
    category: "Tool",
    type: "Web Tool"
  },
  {
    id: 5,
    title: "IT Support Purwokerto",
    desc: "Website IT Support Purwokerto untuk melatih kemampuan di bidang IT Support dan media informasi layanan.",
    tech: ["Wordpress", "PHP"],
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1000&auto=format&fit=crop",
    category: "Web",
    type: "Company Profile"
  }
];

const CERTIFICATES = [
  { id: 1, title: "Belajar Dasar Pemrograman Web", issuer: "Dicoding Indonesia", valid: "2024 - 2026" },
  { id: 2, title: "Belajar Membuat Frontend Web", issuer: "Dicoding Indonesia", valid: "2024 - 2026" },
  { id: 3, title: "Java Course for Beginners", issuer: "Progate", valid: "2024" },
  { id: 4, title: "JavaScript Algorithms", issuer: "Sololearn", valid: "2024" },
];

const TECH_STACK = [
  { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "ReactJS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Tailwind", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
  { name: "NodeJS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
];

const SOCIALS = [
  { icon: Linkedin, url: "https://www.linkedin.com/in/nuril-rizqian", color: "hover:text-[#0077b5]" },
  { icon: Github, url: "https://github.com/ExKik1", color: "hover:text-[#ffffff]" },
  { icon: Mail, url: "mailto:nurilrizqian6@gmail.com", color: "hover:text-[#ea4335]" }
];

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] } 
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

// --- Background Component ---
const BackgroundCanvas = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 150]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);
  const y3 = useTransform(scrollY, [0, 1000], [0, 100]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
       {/* Purple - Top Left */}
       <motion.div style={{ y: y1 }} className="absolute top-[-10%] left-[-10%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-[#3c096c] rounded-full mix-blend-screen filter blur-[100px] md:blur-[150px] opacity-20 animate-pulse"></motion.div>
       {/* Cyan - Top Right */}
       <motion.div style={{ y: y2 }} className="absolute top-[10%] right-[-10%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-[#48cae4] rounded-full mix-blend-screen filter blur-[100px] md:blur-[150px] opacity-10"></motion.div>
       {/* Light Purple - Bottom Left */}
       <motion.div style={{ y: y3 }} className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] bg-[#9d4edd] rounded-full mix-blend-screen filter blur-[120px] opacity-15"></motion.div>
       {/* Extra Blue - Bottom Right */}
       <motion.div className="absolute bottom-[-10%] right-[10%] w-[300px] h-[300px] bg-[#3c096c] rounded-full mix-blend-screen filter blur-[100px] opacity-10 animate-pulse"></motion.div>
    </div>
  );
};

// --- Demo Components ---
const ArithmeticDemo = () => {
    const [input, setInput] = useState('');
    const [result, setResult] = useState(null);
    const handleCalculate = () => {
        try { 
            // Simple safer eval for demo purposes
            const safeEval = new Function('return ' + input); 
            setResult(safeEval()); 
        } catch (e) { 
            setResult("Error"); 
        }
    };
    return (
        <div className="bg-[#0a0a1a] p-6 rounded-xl border border-[#3c096c] h-full flex flex-col items-center justify-center space-y-4">
            <h4 className="text-[#9d4edd] font-bold">Aritmatika Solver v1.0</h4>
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ex: 5 + 3 * 2" className="w-full bg-[#12002b] border border-[#ffffff]/10 rounded-lg p-3 text-white focus:border-[#48cae4] outline-none" />
            <button onClick={handleCalculate} className="w-full bg-[#9d4edd] hover:bg-[#3c096c] text-white py-2 rounded-lg font-bold transition-colors">Hitung</button>
            {result !== null && <div className="text-2xl font-bold text-white mt-4">Hasil: <span className="text-[#48cae4]">{result}</span></div>}
        </div>
    );
};

const AutoChatDemo = () => {
    const [logs, setLogs] = useState([]);
    const [isRunning, setIsRunning] = useState(false);
    const [msg, setMsg] = useState("Hello Discord!");
    useEffect(() => {
        let interval;
        if (isRunning) {
            interval = setInterval(() => { setLogs(prev => [`[${new Date().toLocaleTimeString()}] Sent: "${msg}"`, ...prev.slice(0, 4)]); }, 2000);
        }
        return () => clearInterval(interval);
    }, [isRunning, msg]);
    return (
        <div className="bg-[#0a0a1a] p-6 rounded-xl border border-[#3c096c] h-full flex flex-col space-y-4">
            <h4 className="text-[#9d4edd] font-bold flex items-center gap-2"><Monitor size={16}/> AutoChat Bot Log</h4>
            <div className="flex gap-2">
                <input value={msg} onChange={e => setMsg(e.target.value)} className="flex-1 bg-[#12002b] border border-[#ffffff]/10 rounded p-2 text-sm text-white" />
                <button onClick={() => setIsRunning(!isRunning)} className={`px-4 py-2 rounded font-bold text-white ${isRunning ? 'bg-red-500' : 'bg-green-500'}`}>{isRunning ? <Pause size={16}/> : <Play size={16}/>}</button>
            </div>
            <div className="flex-1 bg-[#050511] rounded border border-[#ffffff]/5 p-3 font-mono text-xs text-[#b8b8b8] overflow-hidden">
                {logs.length === 0 ? <span className="opacity-50">Waiting to start...</span> : logs.map((l, i) => (<div key={i} className="mb-1 text-[#48cae4]">{l}</div>))}
            </div>
        </div>
    );
};

const NotesDemo = () => {
    const [notes, setNotes] = useState([{id: 1, text: "Belajar React"}]);
    const [input, setInput] = useState("");
    const addNote = () => { if(!input) return; setNotes([...notes, {id: Date.now(), text: input}]); setInput(""); };
    return (
        <div className="bg-[#0a0a1a] p-6 rounded-xl border border-[#3c096c] h-full flex flex-col space-y-4">
            <h4 className="text-[#9d4edd] font-bold">Buku Catatan Digital</h4>
            <div className="flex gap-2">
                <input value={input} onChange={e => setInput(e.target.value)} placeholder="Tulis catatan..." className="flex-1 bg-[#12002b] border border-[#ffffff]/10 rounded p-2 text-sm text-white" />
                <button onClick={addNote} className="bg-[#9d4edd] p-2 rounded text-white"><Plus size={20}/></button>
            </div>
            <ul className="flex-1 overflow-y-auto space-y-2 custom-scrollbar pr-2">
                {notes.map(n => (<li key={n.id} className="bg-[#12002b] p-3 rounded flex justify-between items-center text-sm text-white border border-[#ffffff]/5">{n.text}<button onClick={() => setNotes(notes.filter(x => x.id !== n.id))} className="text-red-400 hover:text-red-500"><Trash2 size={14}/></button></li>))}
            </ul>
        </div>
    );
};

const GrowtopiaDemo = () => {
    const [seeds, setSeeds] = useState(200);
    const [price, setPrice] = useState(5);
    return (
        <div className="bg-[#0a0a1a] p-6 rounded-xl border border-[#3c096c] h-full flex flex-col space-y-4">
            <h4 className="text-[#9d4edd] font-bold flex items-center gap-2"><Calculator size={16}/> Profit Calculator</h4>
            <div className="space-y-2"><label className="text-xs text-[#b8b8b8]">Total Seeds</label><input type="number" value={seeds} onChange={e => setSeeds(e.target.value)} className="w-full bg-[#12002b] border border-[#ffffff]/10 rounded p-2 text-white text-sm" /></div>
            <div className="space-y-2"><label className="text-xs text-[#b8b8b8]">Price (Seeds/WL)</label><input type="number" value={price} onChange={e => setPrice(e.target.value)} className="w-full bg-[#12002b] border border-[#ffffff]/10 rounded p-2 text-white text-sm" /></div>
            <div className="mt-auto bg-[#48cae4]/10 p-4 rounded border border-[#48cae4]/30 text-center"><p className="text-xs text-[#48cae4]">Estimated Profit</p><p className="text-2xl font-bold text-white">{(seeds / price).toFixed(1)} WLs</p></div>
        </div>
    );
};

const ITSupportDemo = () => (
    <div className="bg-[#0a0a1a] p-0 rounded-xl border border-[#3c096c] h-full flex flex-col overflow-hidden relative">
        <div className="bg-[#12002b] p-3 border-b border-[#ffffff]/10 flex justify-between items-center"><span className="font-bold text-white text-xs">IT Support PWT</span><div className="flex gap-1"><div className="w-2 h-2 rounded-full bg-red-500"/><div className="w-2 h-2 rounded-full bg-yellow-500"/><div className="w-2 h-2 rounded-full bg-green-500"/></div></div>
        <div className="flex-1 p-4 flex flex-col items-center justify-center text-center space-y-3"><Cpu size={40} className="text-[#9d4edd]" /><h3 className="text-white font-bold">Layanan IT Terpercaya</h3><p className="text-xs text-[#b8b8b8]">Instalasi Jaringan, Service Laptop & Web Dev.</p><button className="px-4 py-1 bg-[#48cae4] text-[#0a0a1a] text-xs font-bold rounded-full">Hubungi WA</button></div>
    </div>
);

// --- Main Components ---

const SplashScreen = ({ onComplete }) => {
    return (
        <motion.div 
            className="fixed inset-0 z-[100] bg-[#0a0a1a] flex flex-col items-center justify-center text-center px-4"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 3.5, duration: 0.8, ease: "easeInOut" }}
            onAnimationComplete={onComplete}
        >
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: [0.6, -0.05, 0.01, 0.99] }}
            >
                <div className="flex gap-4 mb-8 justify-center">
                    <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
                        <Code className="text-[#9d4edd] w-12 h-12" />
                    </motion.div>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3 tracking-tight">Welcome To My</h1>
                <h1 className="text-4xl md:text-6xl font-extrabold text-[#c77dff] text-glow mb-12">Portfolio Website</h1>
            </motion.div>
            <motion.div 
                className="absolute bottom-20 w-full max-w-md px-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <div className="bg-[#12002b] border border-[#3c096c] rounded-full p-3 flex items-center gap-3 shadow-[0_0_30px_rgba(157,78,221,0.2)] animate-pulse">
                    <div className="w-3 h-3 rounded-full bg-[#ea4335]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#fbbc04]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#34a853]"></div>
                    <div className="flex-1 bg-[#0a0a1a] rounded-full px-4 py-1 text-xs text-[#9d4edd] font-mono flex items-center">
                        <Search size={12} className="mr-2" />
                        www.nuril-rizqian.dev
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
      { label: 'Home', id: 'home' },
      { label: 'About', id: 'about' },
      { label: 'Portfolio', id: 'portfolio' },
      { label: 'Contact', id: 'contact' }
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0a1a]/90 backdrop-blur-md border-b border-white/5 py-4 shadow-lg shadow-[#9d4edd]/10' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-bold text-white cursor-pointer hover:text-[#c77dff] transition-colors flex items-center gap-2 group z-50">
           <span className="text-[#9d4edd] group-hover:rotate-12 transition-transform">&lt;</span> Nuril <span className="text-[#9d4edd] group-hover:-rotate-12 transition-transform">/&gt;</span>
        </div>

        <div className="hidden md:flex space-x-8 text-sm font-medium text-[#b8b8b8]">
          {navItems.map((item) => (
            <button 
                key={item.label} 
                onClick={() => scrollToSection(item.id)}
                className="relative group hover:text-white transition-colors bg-transparent border-none cursor-pointer"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#9d4edd] transition-all duration-300 group-hover:w-full box-shadow-glow"></span>
            </button>
          ))}
        </div>

        <div className="md:hidden z-50">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white">
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
        </div>

        <AnimatePresence>
            {mobileMenuOpen && (
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute top-0 left-0 w-full bg-[#0a0a1a] border-b border-[#3c096c] p-6 pt-24 md:hidden shadow-2xl flex flex-col space-y-6 text-center"
                >
                    {navItems.map((item) => (
                        <button 
                            key={item.label} 
                            onClick={() => {
                                scrollToSection(item.id);
                                setMobileMenuOpen(false);
                            }}
                            className="text-lg font-medium text-white hover:text-[#9d4edd] transition-colors py-2 border-b border-white/5"
                        >
                            {item.label}
                        </button>
                    ))}
                </motion.div>
            )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

const TypingEffect = ({ text, delay = 0 }) => {
  const letters = Array.from(text);
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({ opacity: 1, transition: { staggerChildren: 0.05, delayChildren: delay * 0.5 } })
  };
  const child = { visible: { opacity: 1, y: 0, color: "#ffffff" }, hidden: { opacity: 0, y: 20, color: "#9d4edd" } };
  return (
    <motion.div variants={container} initial="hidden" animate="visible" className="inline-block break-words">
      {letters.map((letter, index) => (
        <motion.span variants={child} key={index} className="inline-block mr-[0.05em]">
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.div>
  );
};

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden pt-24 md:pt-20">
      <div className="z-10 w-full max-w-7xl">
        <h2 className="text-lg md:text-2xl font-light text-[#b8b8b8] mb-4 tracking-[0.2em] uppercase">
            <TypingEffect text="Welcome To My" />
        </h2>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.6, 0.05, 0.01, 0.9] }}
          className="text-4xl sm:text-5xl md:text-8xl font-extrabold mb-10 md:mb-16 text-white drop-shadow-[0_0_25px_rgba(157,78,221,0.4)]"
        >
          Portfolio Website
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, type: "spring", stiffness: 50 }}
          className="glass-panel rounded-[24px] md:rounded-[32px] p-1 bg-gradient-to-r from-[#9d4edd]/20 to-[#48cae4]/20 mx-auto w-full max-w-[95%] md:max-w-full"
        >
            <div className="bg-[#0a0a1a]/95 rounded-[22px] md:rounded-[30px] p-6 md:p-16 backdrop-blur-2xl overflow-hidden relative border border-white/5">
                
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
                    <div className="text-left space-y-4 md:space-y-6 flex-1 w-full">
                        <motion.div 
                            initial={{ x: -50, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 1.5 }}
                            className="inline-flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 text-[10px] md:text-xs font-bold tracking-widest text-[#48cae4] uppercase bg-[#48cae4]/10 rounded-full border border-[#48cae4]/20"
                        >
                            <span className="w-2 h-2 rounded-full bg-[#48cae4] animate-ping"></span>
                            Ready to innovate
                        </motion.div>
                        
                        <h2 className="text-3xl sm:text-4xl md:text-7xl font-bold text-white leading-tight">
                            Frontend <br/> 
                            <span className="text-[#c77dff] text-glow">Developer</span>
                        </h2>
                        <p className="text-[#b8b8b8] text-sm md:text-lg font-light">Informatics Engineering Student</p>
                        <p className="text-[#b8b8b8] text-xs md:text-base max-w-lg leading-relaxed">
                            Menciptakan Website yang Inovatif, Fungsional, dan User-Friendly untuk Solusi Digital masa depan.
                        </p>
                        
                        <div className="flex flex-wrap gap-2 md:gap-3 pt-4 md:pt-6">
                            {['React', 'Javascript', 'Node.js', 'Tailwind'].map((tech, idx) => (
                                <motion.span 
                                    key={tech} 
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.8 + (idx * 0.1), type: "spring" }}
                                    className="px-3 py-1.5 md:px-5 md:py-2 text-xs md:text-sm font-medium bg-[#12002b] text-[#c77dff] rounded-lg border border-[#3c096c] hover:border-[#9d4edd] transition-all cursor-default"
                                >
                                    {tech}
                                </motion.span>
                            ))}
                        </div>

                         <div className="flex flex-col sm:flex-row gap-3 md:gap-5 mt-6 md:mt-10">
                            <motion.button 
                                onClick={() => scrollToSection('portfolio')}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-[#3c096c] to-[#9d4edd] rounded-full text-white text-sm md:text-base font-bold shadow-lg transition-all"
                            >
                                Explore Projects <ExternalLink size={18}/>
                            </motion.button>
                            <motion.button 
                                onClick={() => scrollToSection('contact')}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-transparent border border-[#b8b8b8] rounded-full text-[#b8b8b8] text-sm md:text-base font-bold hover:bg-[#48cae4]/5 transition-all"
                            >
                                Contact Me <Mail size={18}/>
                            </motion.button>
                        </div>
                    </div>
                    
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8, x: 50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
                        className="relative w-full max-w-[280px] md:max-w-md flex-shrink-0 mt-8 md:mt-0"
                    >
                         <div className="absolute inset-0 bg-gradient-to-tr from-[#9d4edd] to-[#48cae4] rounded-full blur-[60px] md:blur-[80px] opacity-20 animate-pulse"></div>
                         <img 
                           src="https://cdn3d.iconscout.com/3d/premium/thumb/male-web-developer-4506462-3738665.png" 
                           alt="Developer Illustration" 
                           className="w-full h-auto object-contain relative z-10 drop-shadow-2xl floating-animation" 
                         />
                    </motion.div>
                </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 px-4 md:px-6 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-2 gap-12 md:gap-20 items-center"
        >
            <div className="order-2 md:order-1 space-y-6 md:space-y-8">
                <div className="space-y-2">
                    <h2 className="text-3xl md:text-5xl font-bold text-white">About <span className="text-[#9d4edd] text-glow">Me</span></h2>
                    <div className="h-1.5 w-20 md:w-24 bg-gradient-to-r from-[#9d4edd] to-[#48cae4] rounded-full"></div>
                </div>
                
                <h3 className="text-xl md:text-2xl text-[#b8b8b8] font-medium">Hello, I'm <span className="text-white font-bold">Nuril Rizqian Ar Ridho</span></h3>
                
                <p className="text-[#b8b8b8] leading-relaxed text-base md:text-lg text-justify font-light">
                    Seorang Mahasiswa Teknik Informatika yang memiliki ketertarikan mendalam dalam dunia <span className="text-[#c77dff] font-semibold">Frontend Development</span>. 
                    Saya berfokus pada menciptakan pengalaman digital yang interaktif, responsif, dan estetis menggunakan teknologi terkini.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 md:gap-5">
                    <button onClick={handleDownloadCV} className="px-6 py-3 md:px-8 bg-[#3c096c]/50 hover:bg-[#3c096c] border border-[#9d4edd] text-white rounded-lg transition-all flex items-center justify-center gap-2 group">
                        <Download size={20} className="group-hover:animate-bounce" /> Download CV
                    </button>
                    <button onClick={() => scrollToSection('portfolio')} className="px-6 py-3 md:px-8 bg-transparent border border-[#b8b8b8] text-[#b8b8b8] hover:text-white hover:border-white rounded-lg transition-all flex items-center justify-center gap-2">
                        View Projects <ChevronRight size={18} />
                    </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 pt-4 md:pt-8">
                    {[{ count: "9+", label: "Projects" }, { count: "7", label: "Certificates" }, { count: "2+", label: "Years Exp" }, { count: "24/7", label: "Support" }].map((stat, idx) => (
                        <motion.div key={idx} whileHover={{ y: -5 }} className="bg-[#12002b] p-4 md:p-6 rounded-2xl border border-[#3c096c]/30 text-center">
                            <h4 className="text-2xl md:text-3xl font-bold text-white mb-1 group-hover:text-[#48cae4] transition-colors">{stat.count}</h4>
                            <p className="text-[10px] md:text-xs text-[#b8b8b8] uppercase tracking-wider">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
            
            <div className="order-1 md:order-2 flex justify-center relative">
               <motion.div initial={{ scale: 0.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} className="relative w-64 h-64 md:w-[400px] md:h-[400px]">
                  <div className="absolute inset-0 border-2 border-[#9d4edd]/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
                  <div className="absolute inset-4 border-2 border-[#48cae4]/30 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                  <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-[#3c096c] shadow-[0_0_50px_rgba(157,78,221,0.3)] bg-[#0a0a1a] flex items-center justify-center group">
                      <User size={120} className="md:w-[180px] md:h-[180px] text-[#b8b8b8] group-hover:text-white transition-colors duration-500 group-hover:scale-110" />
                  </div>
                  <div className="absolute bottom-4 -right-2 md:bottom-8 md:-right-4 glass-panel p-3 md:p-4 rounded-xl flex items-center gap-3 neon-glow bg-[#0a0a1a]/80">
                      <div className="relative"><div className="w-3 h-3 bg-[#00ff00] rounded-full animate-ping absolute"></div><div className="w-3 h-3 bg-[#00ff00] rounded-full relative"></div></div>
                      <div><p className="text-[10px] md:text-xs text-[#b8b8b8]">Current Status</p><p className="text-xs md:text-sm font-bold text-white">Open to Work</p></div>
                  </div>
               </motion.div>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => { if (!selectedProject) setIsDemoMode(false); }, [selectedProject]);

  const renderDemo = (id) => {
      switch(id) {
          case 1: return <ArithmeticDemo />;
          case 2: return <AutoChatDemo />;
          case 3: return <NotesDemo />;
          case 4: return <GrowtopiaDemo />;
          case 5: return <ITSupportDemo />;
          default: return <div className="text-white">Demo not available</div>;
      }
  };

  return (
    <section id="portfolio" className="py-20 md:py-32 px-4 md:px-6 relative">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-[#3c096c] to-transparent"></div>
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16 space-y-4">
          <motion.h2 variants={fadeInUp} initial="hidden" whileInView="visible" className="text-3xl md:text-5xl font-bold text-white">
            Portfolio <span className="text-[#48cae4] text-glow">Showcase</span>
          </motion.h2>
          <p className="text-[#b8b8b8] max-w-2xl mx-auto font-light text-sm md:text-base">Explore my journey through projects, certifications, and technical expertise.</p>
        </div>

        {/* Tabs - Scrollable on mobile */}
        <div className="flex justify-start md:justify-center gap-3 md:gap-4 mb-10 md:mb-16 overflow-x-auto pb-4 custom-scrollbar px-2">
          {[ { id: 'projects', label: 'Projects', icon: Monitor }, { id: 'certificates', label: 'Certificates', icon: Award }, { id: 'tech', label: 'Tech Stack', icon: Cpu } ].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`relative flex items-center gap-2 md:gap-3 px-6 py-3 md:px-8 md:py-4 rounded-xl md:rounded-2xl font-medium transition-all whitespace-nowrap border ${activeTab === tab.id ? 'border-[#9d4edd] bg-[#3c096c]/20 shadow-[0_0_20px_rgba(157,78,221,0.2)]' : 'border-[#ffffff]/10 bg-[#ffffff]/5 hover:bg-[#ffffff]/10'}`}>
              <tab.icon size={18} className={activeTab === tab.id ? "text-[#9d4edd]" : "text-[#b8b8b8]"} /> <span className={activeTab === tab.id ? "text-white" : "text-[#b8b8b8]"}>{tab.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode='wait'>
          <motion.div key={activeTab} variants={staggerContainer} initial="hidden" animate="visible" exit={{ opacity: 0, y: -20 }} className="min-h-[400px]">
            {activeTab === 'projects' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {PROJECTS.map((project) => (
                  <motion.div key={project.id} variants={fadeInUp} whileHover={{ y: -10 }} className="group bg-[#12002b] rounded-[20px] md:rounded-[24px] overflow-hidden border border-[#ffffff]/5 hover:border-[#9d4edd]/50 transition-all flex flex-col h-full">
                    <div className="h-48 md:h-56 overflow-hidden relative cursor-pointer" onClick={() => setSelectedProject(project)}>
                        <div className="absolute inset-0 bg-[#0a0a1a]/40 group-hover:bg-transparent transition-all duration-500 z-10"></div>
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute top-3 right-3 md:top-4 md:right-4 z-20 bg-[#0a0a1a]/60 backdrop-blur-sm px-2 py-1 md:px-3 md:py-1 rounded-full text-[10px] md:text-xs font-bold text-white border border-[#ffffff]/10">{project.category}</div>
                    </div>
                    <div className="p-6 md:p-8 flex-1 flex flex-col">
                      <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3 group-hover:text-[#c77dff] transition-colors">{project.title}</h3>
                      <p className="text-[#b8b8b8] text-xs md:text-sm mb-4 md:mb-6 line-clamp-3 leading-relaxed">{project.desc}</p>
                      <div className="mt-auto pt-4 md:pt-6 border-t border-[#ffffff]/5 flex items-center justify-between">
                          <div className="flex gap-2">{project.tech.slice(0, 2).map((t, i) => (<span key={i} className="text-[10px] px-2 py-1 bg-[#3c096c]/20 text-[#c77dff] rounded border border-[#3c096c]/30">{t}</span>))}</div>
                          <button onClick={() => setSelectedProject(project)} className="text-xs md:text-sm font-bold text-white flex items-center gap-1 md:gap-2 hover:gap-3 transition-all group/btn">Details <ChevronRight size={14} className="text-[#9d4edd] group-hover/btn:translate-x-1 transition-transform" /></button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
            
            {activeTab === 'tech' && (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                    {TECH_STACK.map((tech, i) => (
                        <motion.div key={i} variants={fadeInUp} whileHover={{ y: -5, borderColor: "#9d4edd" }} className="flex flex-col items-center justify-center p-6 md:p-8 bg-[#12002b] rounded-2xl md:rounded-3xl border border-[#ffffff]/5 aspect-square group transition-all">
                             <img src={tech.logo} alt={tech.name} className="w-12 h-12 md:w-16 md:h-16 mb-3 md:mb-4 object-contain group-hover:scale-110 transition-transform drop-shadow-lg" />
                             <span className="text-[#b8b8b8] text-sm md:text-base font-medium group-hover:text-white transition-colors">{tech.name}</span>
                        </motion.div>
                    ))}
                </div>
            )}
            
            {activeTab === 'certificates' && (
                <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                    {CERTIFICATES.map((cert) => (
                        <motion.div key={cert.id} variants={fadeInUp} className="glass-panel p-6 md:p-8 rounded-2xl md:rounded-3xl flex items-center gap-4 md:gap-6 hover:bg-[#ffffff]/5 transition-colors group border border-[#ffffff]/5 hover:border-[#48cae4]/30">
                            <div className="w-16 h-16 md:w-20 md:h-20 bg-[#12002b] rounded-xl md:rounded-2xl flex-shrink-0 flex items-center justify-center text-[#9d4edd] group-hover:text-[#48cae4] border border-[#3c096c]/30 shadow-lg"><Award size={32} className="md:w-10 md:h-10"/></div>
                            <div>
                                <h3 className="text-base md:text-xl font-bold text-white mb-1 md:mb-2 group-hover:text-[#c77dff] transition-colors">{cert.title}</h3>
                                <p className="text-xs md:text-sm text-[#b8b8b8] mb-2">{cert.issuer}</p>
                                <span className="text-[10px] md:text-xs font-mono text-[#48cae4] px-2 py-1 bg-[#48cae4]/10 rounded border border-[#48cae4]/20">{cert.valid}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedProject && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-[#0a0a1a]/90 backdrop-blur-md" onClick={() => setSelectedProject(null)}>
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} onClick={(e) => e.stopPropagation()} className="bg-[#12002b] w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[24px] md:rounded-[32px] border border-[#3c096c]/50 shadow-2xl relative custom-scrollbar flex flex-col md:flex-row">
                    <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 md:top-6 md:right-6 z-50 p-2 bg-[#0a0a1a]/50 hover:bg-[#ea4335] rounded-full text-white backdrop-blur-md border border-white/10"><X size={20} /></button>
                    <div className="md:w-1/2 relative h-[250px] md:h-auto flex-shrink-0">
                        <img src={selectedProject.image} className="w-full h-full object-cover" alt={selectedProject.title} />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#12002b] via-transparent to-transparent md:bg-gradient-to-r"></div>
                    </div>
                    <div className="p-6 md:p-10 flex flex-col md:w-1/2">
                        {isDemoMode ? (
                            <div className="flex flex-col h-full min-h-[300px]">
                                <div className="flex items-center justify-between mb-4"><h3 className="text-lg md:text-xl font-bold text-white flex items-center gap-2"><Globe size={20} className="text-[#48cae4]"/> Live Demo</h3><button onClick={() => setIsDemoMode(false)} className="text-xs text-[#b8b8b8] hover:text-white underline">Back</button></div>
                                <div className="flex-1 bg-[#0a0a1a] rounded-xl border border-[#ffffff]/10 overflow-hidden">{renderDemo(selectedProject.id)}</div>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-2xl md:text-4xl font-bold text-white mb-2">{selectedProject.title}</h2>
                                <p className="text-[#9d4edd] font-mono text-sm md:text-base mb-6 md:mb-8 flex items-center gap-2"><span className="w-2 h-2 bg-[#48cae4] rounded-full animate-pulse"></span>{selectedProject.type}</p>
                                <div className="space-y-6 md:space-y-8 flex-1">
                                    <div><h3 className="text-xs md:text-sm font-bold text-[#b8b8b8] uppercase tracking-widest mb-2 md:mb-4">Overview</h3><p className="text-[#b8b8b8] text-sm md:text-base leading-relaxed font-light">{selectedProject.desc}</p></div>
                                    <div><h3 className="text-xs md:text-sm font-bold text-[#b8b8b8] uppercase tracking-widest mb-2 md:mb-4">Tech Stack</h3><div className="flex flex-wrap gap-2 md:gap-3">{selectedProject.tech.map(t => (<span key={t} className="text-xs md:text-sm px-3 py-1.5 md:px-4 md:py-2 bg-[#0a0a1a] text-[#c77dff] border border-[#3c096c] rounded-lg flex items-center gap-2 shadow-inner"><Terminal size={12} /> {t}</span>))}</div></div>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-8 md:mt-12 pt-6 md:pt-8 border-t border-[#ffffff]/10">
                                    <button onClick={() => setIsDemoMode(true)} className="flex-1 py-3 md:py-4 bg-[#9d4edd] hover:bg-[#3c096c] text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg"><Globe size={18} /> Live Demo</button>
                                    <button className="flex-1 py-3 md:py-4 bg-[#0a0a1a] hover:bg-[#12002b] text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all border border-[#ffffff]/10 hover:border-[#ffffff]/30"><Github size={18} /> Source Code</button>
                                </div>
                            </>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Contact = () => {
  const handleSendMessage = (e) => { 
      e.preventDefault(); 
      const name = e.target[0].value; 
      const email = e.target[1].value; 
      const message = e.target[2].value; 
      window.location.href = `mailto:nurilrizqian6@gmail.com?subject=Message from ${name}&body=Name: ${name}%0D%0AEmail: ${email}%0D%0AMessage: ${message}`; 
  };

  // State for Community Comments
  // Initialize from localStorage safely
  const [comments, setComments] = useState(() => {
    try {
        const saved = localStorage.getItem('portfolio_comments');
        return saved ? JSON.parse(saved) : [
          {
              id: 1,
              name: "Nuril",
              initials: "NR",
              text: "Thanks for visiting! Feel free to leave a comment below. 👇",
              time: "Pinned",
              isAdmin: true
          }
        ];
    } catch (e) {
        return [{
            id: 1,
            name: "Nuril",
            initials: "NR",
            text: "Thanks for visiting! Feel free to leave a comment below. 👇",
            time: "Pinned",
            isAdmin: true
        }];
    }
  });
  
  const [newName, setNewName] = useState("");
  const [newComment, setNewComment] = useState("");

  // Persist comments to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('portfolio_comments', JSON.stringify(comments));
  }, [comments]);

  const handleAddComment = () => {
      if (!newName.trim() || !newComment.trim()) return;

      const initials = newName
          .split(" ")
          .map((n) => n[0])
          .slice(0, 2)
          .join("")
          .toUpperCase();

      const now = new Date();
      // Format example: 25 Des, 21:30
      // We manually construct to match preferred ID style "DD MMM, HH:mm"
      const dateOptions = { day: 'numeric', month: 'short' };
      const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }).replace('.', ':');
      const dateStr = now.toLocaleDateString('id-ID', dateOptions);
      const formattedTime = `${dateStr}, ${timeStr}`;

      const newEntry = {
          id: Date.now(),
          name: newName,
          initials: initials,
          text: newComment,
          time: formattedTime,
          isAdmin: false
      };

      setComments([...comments, newEntry]);
      // Keep name if user wants to comment again, or clear it if you prefer: setNewName("");
      setNewComment(""); 
  };

  return (
    <section id="contact" className="py-20 md:py-32 px-4 md:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} className="space-y-6 md:space-y-8">
             <div><h2 className="text-3xl md:text-5xl font-bold text-white mb-2 md:mb-4">Get in <span className="text-[#9d4edd]">Touch</span></h2><p className="text-[#b8b8b8] text-sm md:text-lg font-light">Have a project in mind? Let's build something extraordinary together.</p></div>
             <form className="space-y-4 md:space-y-6" onSubmit={handleSendMessage}>
                <div className="relative group"><User className="absolute left-4 top-4 text-[#b8b8b8]" size={20} /><input required type="text" placeholder="Your Name" className="w-full bg-[#12002b] border border-[#3c096c] rounded-xl pl-12 pr-4 py-3 md:py-4 text-white focus:outline-none focus:border-[#9d4edd] placeholder:text-[#555]" /></div>
                <div className="relative group"><Mail className="absolute left-4 top-4 text-[#b8b8b8]" size={20} /><input required type="email" placeholder="Your Email" className="w-full bg-[#12002b] border border-[#3c096c] rounded-xl pl-12 pr-4 py-3 md:py-4 text-white focus:outline-none focus:border-[#9d4edd] placeholder:text-[#555]" /></div>
                <div className="relative group"><MessageSquare className="absolute left-4 top-4 text-[#b8b8b8]" size={20} /><textarea required rows="5" placeholder="Your Message" className="w-full bg-[#12002b] border border-[#3c096c] rounded-xl pl-12 pr-4 py-3 md:py-4 text-white focus:outline-none focus:border-[#9d4edd] resize-none placeholder:text-[#555]"></textarea></div>
                <button type="submit" className="w-full bg-gradient-to-r from-[#3c096c] to-[#9d4edd] text-white font-bold py-3 md:py-4 rounded-xl hover:opacity-90 transition-all flex justify-center items-center gap-2">Send Message <Send size={20} /></button>
             </form>
          </motion.div>
          
          <div className="space-y-6 md:space-y-8">
             <div className="grid grid-cols-3 gap-3 md:gap-4">{SOCIALS.map((social, idx) => (<motion.a key={idx} href={social.url} target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} className={`bg-[#12002b] border border-[#3c096c] p-4 md:p-6 rounded-xl md:rounded-2xl flex items-center justify-center text-[#b8b8b8] ${social.color} hover:border-white/20 transition-all`}><social.icon size={28} className="md:w-8 md:h-8" /></motion.a>))}</div>
             
             <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} className="glass-panel rounded-[24px] md:rounded-[32px] p-6 md:p-8 h-[450px] md:h-[500px] flex flex-col relative overflow-hidden">
                 <div className="flex items-center justify-between mb-4 md:mb-6"><h3 className="text-lg md:text-xl font-bold text-white">Community</h3><span className="text-[10px] md:text-xs bg-[#9d4edd]/20 text-[#c77dff] px-2 py-1 md:px-3 rounded-full border border-[#9d4edd]/30">Live Chat</span></div>
                 
                 <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar mb-4">
                     {comments.map((comment) => (
                         <div key={comment.id} className="flex gap-3 md:gap-4">
                             <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-xs md:text-sm shadow-lg ${comment.isAdmin ? 'bg-gradient-to-br from-[#9d4edd] to-[#48cae4]' : 'bg-[#12002b] border border-[#3c096c]'}`}>
                                 {comment.initials}
                             </div>
                             <div className="bg-[#0a0a1a]/50 p-3 md:p-4 rounded-r-2xl rounded-bl-2xl border border-[#ffffff]/5">
                                 <div className="flex justify-between items-baseline mb-1 gap-2">
                                     <span className={`text-xs md:text-sm font-bold ${comment.isAdmin ? 'text-[#c77dff]' : 'text-white'}`}>{comment.name}</span>
                                     <span className="text-[10px] text-[#555]">{comment.time}</span>
                                 </div>
                                 <p className="text-xs md:text-sm text-[#b8b8b8]">{comment.text}</p>
                             </div>
                         </div>
                     ))}
                 </div>
                 
                 <div className="relative mt-auto flex flex-col gap-2">
                     <input 
                        type="text" 
                        placeholder="Your Name" 
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className="w-full bg-[#0a0a1a] rounded-lg px-3 py-2 text-xs md:text-sm text-white focus:outline-none border border-[#3c096c] focus:border-[#9d4edd] placeholder:text-[#555]" 
                     />
                     <div className="relative">
                        <input 
                            type="text" 
                            placeholder="Write a comment..." 
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
                            className="w-full bg-[#0a0a1a] rounded-full px-4 md:px-6 py-3 md:py-4 text-xs md:text-sm text-white focus:outline-none border border-[#3c096c] focus:border-[#9d4edd] pr-10 md:pr-12 placeholder:text-[#555]" 
                        />
                        <button 
                            onClick={handleAddComment}
                            className="absolute right-2 top-2 p-1.5 md:p-2 bg-[#9d4edd] rounded-full text-white hover:bg-[#c77dff] transition-colors"
                        >
                            <Send size={14} className="md:w-4 md:h-4"/>
                        </button>
                     </div>
                 </div>
             </motion.div>
          </div>
      </div>
    </section>
  );
};

const Footer = () => (
    <footer className="bg-[#050511] border-t border-[#ffffff]/5 py-8 md:py-12 text-center relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
            <div className="text-center md:text-left"><p className="text-white font-bold text-base md:text-lg mb-1">Nuril Rizqian Ar Ridho</p><p className="text-[#555] text-xs md:text-sm">Frontend Developer based in Indonesia.</p></div>
            <p className="text-[#555] text-xs md:text-sm">&copy; {new Date().getFullYear()} All rights reserved.</p>
        </div>
    </footer>
)

const App = () => {
  const [loading, setLoading] = useState(true);
  return (
    <>
      <GlobalStyles />
      <AnimatePresence>
        {loading ? ( <SplashScreen key="splash" onComplete={() => setLoading(false)} /> ) : (
            <motion.div key="main" className="bg-[#0a0a1a] min-h-screen text-[#b8b8b8] font-sans selection:bg-[#9d4edd]/30 overflow-x-hidden">
              <BackgroundCanvas />
              <Navbar />
              <Hero />
              <About />
              <Portfolio />
              <Contact />
              <Footer />
            </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default App;