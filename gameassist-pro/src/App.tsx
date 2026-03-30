/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Download, 
  Layers, 
  History, 
  BarChart3, 
  Cpu, 
  ChevronRight, 
  Monitor, 
  Apple,
  Mail,
  Shield,
  FileText,
  CheckCircle2
} from "lucide-react";
import { useState, ReactNode, useEffect, useRef } from "react";

import productImage from "../images/gameassist-pro-dashboard.png";

const PRODUCT_IMAGE = productImage;

export default function App() {
  const [activeTab, setActiveTab] = useState<'windows' | 'macos'>('windows');
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = ['home', 'features', 'download'];
      const scrollPosition = window.scrollY + 100; // Offset for navbar height

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-brand/30 selection:text-brand grid-bg relative">
      {/* Global Background Glows */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-[#1DAEFF]/5 blur-[150px] rounded-full -z-10 pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-[#32F3E7]/5 blur-[150px] rounded-full -z-10 pointer-events-none" />
      <InteractiveParticles />
      <PokerTechBackground />

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-[#06131A]/80 backdrop-blur-xl border-b border-[#32F3E7]/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-2' 
          : 'bg-transparent border-b border-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl brand-gradient flex items-center justify-center shadow-lg shadow-brand/20 group-hover:shadow-brand/40 group-hover:scale-105 transition-all duration-500">
              <BarChart3 className="text-[#010B17] w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-text-main font-display uppercase group-hover:text-white transition-colors">
              GameAssist <span className="text-brand drop-shadow-[0_0_8px_rgba(50,243,231,0.5)]">Pro</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-2 p-1.5 rounded-full bg-white/[0.02] border border-white/5 backdrop-blur-md">
            {[
              { id: 'home', label: '首页' },
              { id: 'features', label: '核心功能' }
            ].map((item) => (
              <a 
                key={item.id}
                href={`#${item.id}`} 
                className={`relative px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                  activeSection === item.id ? 'text-[#010B17]' : 'text-[#A7B4C4] hover:text-white'
                }`}
              >
                {activeSection === item.id && (
                  <motion.div 
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-brand rounded-full shadow-[0_0_15px_rgba(50,243,231,0.4)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            ))}
          </div>

          <a 
            href="#download"
            className="px-6 py-2.5 rounded-full brand-gradient text-[#010B17] font-bold text-sm glow-button hover:scale-105 transition-transform duration-300"
          >
            立即下载
          </a>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-64 lg:pt-72 pb-32 overflow-hidden min-h-[90vh] flex flex-col justify-center">
          {/* Background Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] bg-[#1DAEFF]/5 blur-[150px] rounded-full -z-10 pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A1626] border border-[#32F3E7]/20 text-brand text-xs font-medium mb-8 tracking-widest uppercase shadow-[0_0_15px_rgba(50,243,231,0.05)]">
                <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                全新 V2.1.0 版本上线
              </div>
              
              <h1 className="text-6xl lg:text-7xl font-bold mb-8 leading-[1.1] text-gradient font-display tracking-tight">
                掌控对局节奏<br />
                <span className="text-brand">数据驱动决策</span>
              </h1>
              
              <p className="text-lg text-text-secondary mb-12 leading-relaxed max-w-lg font-normal">
                专为进阶玩家打造的轻量级辅助工具。提供游戏多开、牌局复盘与对手数据分析，助你建立持续的盈利优势。
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a 
                  href="#download" 
                  className="px-8 py-3.5 rounded-xl brand-gradient text-[#010B17] font-bold text-base glow-button flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  免费下载
                </a>
                <a 
                  href="#features" 
                  className="px-8 py-3.5 rounded-xl secondary-button text-sm font-medium flex items-center justify-center gap-2"
                >
                  了解核心功能
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-sm text-text-muted font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand/70" /> 
                  <span>支持 WPK 平台</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand/70" /> 
                  <span>更多平台接入中</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand/70" /> 
                  <span>安全无毒认证</span>
                </div>
              </div>
            </motion.div>

            {/* Product Image Display Area */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative group lg:col-span-7 animate-float [perspective:2000px]"
            >
              {/* Decorative Glow */}
              <div className="absolute -inset-10 bg-[#32F3E7]/20 rounded-full blur-[100px] transition-all duration-1000 opacity-40 group-hover:opacity-70 group-hover:bg-[#32F3E7]/30 pointer-events-none" />
              
              <div className="relative rounded-2xl overflow-hidden border border-[#32F3E7]/30 shadow-[0_0_40px_rgba(50,243,231,0.2)] group-hover:shadow-[0_0_80px_rgba(50,243,231,0.5)] group-hover:border-[#32F3E7]/70 bg-[#08111F] flex items-center justify-center p-1.5 group-hover:p-0 transition-all duration-700 ease-out [transform:rotateY(-12deg)_rotateX(4deg)] group-hover:[transform:rotateY(0deg)_rotateX(0deg)]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#1DAEFF]/20 to-transparent opacity-30" />
                <img 
                  key={PRODUCT_IMAGE}
                  src={PRODUCT_IMAGE} 
                  alt="GameAssist Pro Dashboard" 
                  className="w-full h-auto block transform group-hover:scale-105 transition-all duration-700 ease-out rounded-xl group-hover:rounded-2xl"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                
                {/* Subtle Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#010B17]/80 via-transparent to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </div>

          {/* Scroll Down Indicator */}
          <motion.div 
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-medium">Scroll</span>
            <div className="w-px h-12 bg-gradient-to-b from-[#32F3E7]/30 to-transparent" />
          </motion.div>
        </section>

        {/* Features Section */}
        <motion.section 
          id="features" 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="py-32 relative min-h-screen flex flex-col justify-center"
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#32F3E7]/20 to-transparent" />
          
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-20 text-center lg:text-left">
              <h2 className="text-4xl font-bold mb-4 tracking-tight font-display text-text-main">核心功能</h2>
              <p className="text-text-secondary max-w-2xl text-base">围绕多开、复盘与数据分析，提供日常使用最核心的四项能力。</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <FeatureCard 
                icon={<Layers className="w-6 h-6" />}
                title="游戏多开"
                description="支持同时运行多个游戏窗口，帮助玩家在多桌场景下更高效地切换与管理操作，减少界面分散带来的注意力损耗。"
                features={["多窗口管理更集中", "适合高频使用场景", "降低切换操作成本"]}
              />
              <FeatureCard 
                icon={<BarChart3 className="w-6 h-6" />}
                title="对手数据分析复盘"
                description="结合对手历史数据进行整理与复盘，帮助识别行为倾向与打法特征，让分析不只停留在单局，而是形成更持续的判断依据。"
                features={["整理历史行为数据", "辅助识别打法特征", "提升复盘参考维度"]}
              />
              <FeatureCard 
                icon={<History className="w-6 h-6" />}
                title="德州扑克游戏复盘"
                description="快速回看每局对战过程，聚焦关键牌局与决策节点，让复盘过程从“回忆”转向更清晰的结构化查看。"
                features={["关键手牌路径更清楚", "复盘入口更直接", "方便梳理决策过程"]}
              />
              <FeatureCard 
                icon={<Cpu className="w-6 h-6" />}
                title="AI 实时分析"
                description="在对局过程中提供 AI 实时分析能力，大力开发中……"
                badge="内测中"
                isDeveloping
              />
            </div>
          </div>
        </motion.section>

        {/* Detailed Download Section */}
        <motion.section 
          id="download" 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="py-32 relative overflow-hidden min-h-screen flex flex-col justify-center"
        >
          <div className="absolute inset-0 bg-[#1DAEFF]/5 blur-[150px] rounded-full translate-y-1/2 -z-10 pointer-events-none" />
          
          <div className="max-w-5xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-4 font-display tracking-tight text-text-main">准备好开始了吗？</h2>
            <p className="text-text-secondary mb-16 text-base max-w-2xl mx-auto">请选择与你设备匹配的系统版本。Mac 用户请按芯片类型选择安装包。</p>
            
            <div className="grid sm:grid-cols-2 gap-10">
              <div className="glass-dark p-10 rounded-[32px] text-left hover:border-[#1DAEFF]/30 transition-colors group">
                <div className="w-14 h-14 rounded-xl bg-[#0A1626] border border-[#32F3E7]/20 flex items-center justify-center mb-8 group-hover:border-[#1DAEFF]/50 transition-colors duration-500 shadow-[0_0_15px_rgba(50,243,231,0.05)]">
                  <Monitor className="text-brand w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2 font-display text-text-main">Windows 版</h3>
                <p className="text-sm text-text-muted mb-10">支持 Windows 10 / 11 (64-bit)</p>
                <button className="w-full py-4 rounded-xl brand-gradient text-[#010B17] font-bold transition-all duration-300 flex items-center justify-center gap-2 glow-button">
                  <Download className="w-5 h-5" /> 下载 .exe 安装包
                </button>
              </div>

              <div className="glass-dark p-10 rounded-[32px] text-left hover:border-[#1DAEFF]/30 transition-colors group">
                <div className="w-14 h-14 rounded-xl bg-[#0A1626] border border-[#32F3E7]/20 flex items-center justify-center mb-8 group-hover:border-[#1DAEFF]/50 transition-colors duration-500 shadow-[0_0_15px_rgba(50,243,231,0.05)]">
                  <Apple className="text-brand w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2 font-display text-text-main">MacOS 版</h3>
                <p className="text-sm text-text-muted mb-10">支持 macOS 12.0 或更高版本</p>
                <div className="space-y-3">
                  <button className="w-full py-3.5 rounded-xl secondary-button text-sm font-medium flex items-center justify-center gap-2">
                    Apple Silicon (M1/M2/M3)
                  </button>
                  <button className="w-full py-3.5 rounded-xl secondary-button text-sm font-medium flex items-center justify-center gap-2">
                    Intel 处理器
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-8 text-xs text-text-muted uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand/50" /> 100% 安全无毒
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand/50" /> 自动更新支持
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand/50" /> 极速安装体验
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="py-10 border-t border-[#32F3E7]/10 bg-[#010B17]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[#0A1626] border border-[#32F3E7]/20 flex items-center justify-center">
              <BarChart3 className="text-brand w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-medium tracking-tight text-text-secondary">GAMEASSIST PRO © 2026</span>
          </div>

          <div className="flex gap-8 text-xs text-text-muted">
            <a href="#" className="hover:text-text-main transition-colors flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> 客服邮箱
            </a>
            <a href="#" className="hover:text-text-main transition-colors flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" /> 用户协议
            </a>
            <a href="#" className="hover:text-text-main transition-colors flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" /> 隐私政策
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ 
  icon, 
  title, 
  description, 
  badge, 
  features,
  isDeveloping
}: { 
  icon: ReactNode, 
  title: string, 
  description: string, 
  badge?: string,
  features?: string[],
  isDeveloping?: boolean
}) {
  return (
    <motion.div 
      className={`glass p-8 rounded-2xl border border-[#32F3E7]/10 hover:border-[#1DAEFF]/30 hover:bg-[#0C1B2D]/80 transition-all duration-500 group relative ${isDeveloping ? 'opacity-60' : ''}`}
      whileHover={{ y: -2 }}
    >
      <div className="w-12 h-12 rounded-xl bg-[#08111F] border border-[#32F3E7]/20 flex items-center justify-center mb-6 group-hover:border-[#1DAEFF]/50 transition-colors duration-500 shadow-[0_0_15px_rgba(50,243,231,0.05)]">
        <div className="text-brand">{icon}</div>
      </div>
      <h3 className="text-lg font-bold mb-3 flex items-center gap-3 text-text-main">
        {title}
        {badge && (
          <span className="px-2 py-0.5 rounded bg-brand/10 text-brand text-[10px] font-medium uppercase tracking-wider border border-brand/20">
            {badge}
          </span>
        )}
      </h3>
      <p className="text-text-secondary text-sm leading-relaxed mb-6">
        {description}
      </p>
      
      {features && (
        <ul className="space-y-3">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-2 text-xs text-text-muted group-hover:text-text-secondary transition-colors">
              <div className="w-1 h-1 rounded-full bg-brand/50" />
              {feature}
            </li>
          ))}
        </ul>
      )}

      {isDeveloping && (
        <div className="mt-4 pt-4 border-t border-[#32F3E7]/10">
          <div className="flex items-center gap-2 text-[10px] text-brand/60 font-mono uppercase tracking-tighter">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand"></span>
            </span>
            System Upgrading...
          </div>
        </div>
      )}
    </motion.div>
  );
}

function PokerTechBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-20">
      {/* Tech Chip - Hero Section (Left) */}
      <motion.div 
        className="absolute left-[2%] top-[5%] text-[#32F3E7] opacity-10 drop-shadow-[0_0_15px_rgba(50,243,231,0.3)]"
        animate={{ y: [0, -20, 0], rotate: [0, 45, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="240" height="240" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="50" cy="50" r="46" strokeDasharray="4 4" opacity="0.8"/>
          <circle cx="50" cy="50" r="38" opacity="0.4"/>
          <circle cx="50" cy="50" r="12" />
          <path d="M50 4v10M50 86v10M4 50h10M86 50h10M17.5 17.5l7 7M75.5 75.5l7 7M17.5 82.5l7-7M75.5 24.5l7-7" opacity="0.6" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
          <circle cx="50" cy="25" r="2" fill="currentColor" />
          <circle cx="50" cy="75" r="2" fill="currentColor" />
          <circle cx="25" cy="50" r="2" fill="currentColor" />
          <circle cx="75" cy="50" r="2" fill="currentColor" />
        </svg>
      </motion.div>

      {/* Data HUD / Win Rate Graph - Hero Section (Right) */}
      <motion.div 
        className="absolute right-[5%] top-[12%] text-[#32F3E7] opacity-[0.15] drop-shadow-[0_0_20px_rgba(50,243,231,0.2)]"
        animate={{ y: [0, -25, 0], x: [0, 10, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut", delay: 5 }}
      >
        <svg width="320" height="240" viewBox="0 0 200 150" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="10" y="10" width="180" height="130" rx="8" opacity="0.3" />
          <path d="M10 40 L 190 40" strokeDasharray="4 4" opacity="0.2" />
          <path d="M10 100 L 190 100" strokeDasharray="4 4" opacity="0.2" />
          {/* Line graph */}
          <path d="M20 120 L 50 80 L 80 90 L 110 40 L 140 60 L 180 30" stroke="#32F3E7" strokeWidth="2" />
          {/* Points */}
          <circle cx="50" cy="80" r="3" fill="#32F3E7" />
          <circle cx="110" cy="40" r="3" fill="#32F3E7" />
          <circle cx="180" cy="30" r="3" fill="#32F3E7" />
          {/* Suit overlay (Diamond) */}
          <path d="M160 100 L 170 115 L 160 130 L 150 115 Z" fill="currentColor" opacity="0.15" />
          <text x="20" y="30" fontSize="10" fontFamily="monospace" fill="currentColor" stroke="none" opacity="0.6">WIN RATE %</text>
        </svg>
      </motion.div>

      {/* Card Spread (Spade & Heart) - Features Section (Left) */}
      <motion.div 
        className="absolute left-[8%] top-[35%] text-[#1DAEFF] opacity-[0.12] drop-shadow-[0_0_15px_rgba(29,174,255,0.3)]"
        animate={{ y: [0, 30, 0], rotate: [-10, 0, -10] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      >
        <svg width="280" height="280" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.5">
          {/* Back card */}
          <g transform="rotate(-15 100 100) translate(-20, -10)" opacity="0.4">
            <rect x="60" y="40" width="80" height="120" rx="6" />
            <rect x="66" y="46" width="68" height="108" rx="3" strokeDasharray="2 4" />
            <path d="M90 85 C 90 75, 110 75, 110 85 C 110 100, 100 110, 100 110 C 100 110, 90 100, 90 85 Z" fill="currentColor" opacity="0.2"/>
          </g>
          {/* Front card */}
          <g transform="rotate(5 100 100) translate(10, 10)">
            <rect x="60" y="40" width="80" height="120" rx="6" />
            <rect x="66" y="46" width="68" height="108" rx="3" opacity="0.6" />
            {/* Spade */}
            <path d="M100 80 C 100 80, 85 100, 85 110 C 85 120, 100 120, 100 120 C 100 120, 115 120, 115 110 C 115 100, 100 80, 100 80 Z" fill="currentColor" opacity="0.2"/>
            <path d="M100 120 L 95 130 L 105 130 Z" fill="currentColor" opacity="0.2"/>
            <text x="72" y="65" fontSize="16" fontFamily="serif" fill="currentColor" stroke="none" opacity="0.8">A</text>
            <text x="128" y="145" fontSize="16" fontFamily="serif" fill="currentColor" stroke="none" opacity="0.8" transform="rotate(180 128 145)">A</text>
          </g>
        </svg>
      </motion.div>

      {/* Scattered Tech Chips - Features Section (Right) */}
      <motion.div 
        className="absolute right-[10%] top-[55%] text-[#1DAEFF] opacity-10"
        animate={{ y: [0, 15, 0], rotate: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      >
        <svg width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="50" cy="50" r="40" strokeDasharray="2 6" opacity="0.8"/>
          <circle cx="50" cy="50" r="25" opacity="0.4"/>
          <path d="M50 10v15M50 75v15M10 50h15M75 50h15" opacity="0.6" />
          <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.3"/>
        </svg>
      </motion.div>

      {/* Extra Card Spread - Download Section (Right) */}
      <motion.div 
        className="absolute right-[15%] top-[80%] text-[#32F3E7] opacity-[0.12] drop-shadow-[0_0_15px_rgba(50,243,231,0.3)]"
        animate={{ y: [0, -30, 0], rotate: [10, 0, 10] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      >
        <svg width="240" height="240" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="1.5">
          <g transform="rotate(15 100 100) translate(10, -10)" opacity="0.4">
            <rect x="60" y="40" width="80" height="120" rx="6" />
            <rect x="66" y="46" width="68" height="108" rx="3" strokeDasharray="2 4" />
          </g>
          <g transform="rotate(-5 100 100) translate(-10, 10)">
            <rect x="60" y="40" width="80" height="120" rx="6" />
            <rect x="66" y="46" width="68" height="108" rx="3" opacity="0.6" />
            <path d="M100 80 L 115 100 L 100 120 L 85 100 Z" fill="currentColor" opacity="0.2"/>
            <text x="72" y="65" fontSize="16" fontFamily="serif" fill="currentColor" stroke="none" opacity="0.8">K</text>
            <text x="128" y="145" fontSize="16" fontFamily="serif" fill="currentColor" stroke="none" opacity="0.8" transform="rotate(180 128 145)">K</text>
          </g>
        </svg>
      </motion.div>

      {/* Subtle Suit Particles - Distributed across the whole page */}
      <motion.div className="absolute right-[20%] top-[8%] text-[#1DAEFF] opacity-10 text-6xl font-serif select-none drop-shadow-[0_0_10px_rgba(29,174,255,0.5)]"
        animate={{ y: [0, 20, 0], rotate: [0, 15, 0] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}>♠</motion.div>
      <motion.div className="absolute left-[35%] top-[20%] text-[#32F3E7] opacity-10 text-5xl font-serif select-none drop-shadow-[0_0_10px_rgba(50,243,231,0.5)]"
        animate={{ y: [0, -15, 0], rotate: [0, -15, 0] }} transition={{ duration: 19, repeat: Infinity, ease: "easeInOut", delay: 3 }}>♦</motion.div>
      <motion.div className="absolute right-[45%] top-[40%] text-[#1DAEFF] opacity-10 text-4xl font-serif select-none drop-shadow-[0_0_10px_rgba(29,174,255,0.5)]"
        animate={{ y: [0, 15, 0], rotate: [0, 20, 0] }} transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", delay: 7 }}>♣</motion.div>
      <motion.div className="absolute left-[15%] top-[60%] text-[#32F3E7] opacity-10 text-5xl font-serif select-none drop-shadow-[0_0_10px_rgba(50,243,231,0.5)]"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }} transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 1 }}>♥</motion.div>
      <motion.div className="absolute right-[30%] top-[75%] text-[#1DAEFF] opacity-10 text-5xl font-serif select-none drop-shadow-[0_0_10px_rgba(29,174,255,0.5)]"
        animate={{ y: [0, 25, 0], rotate: [0, -15, 0] }} transition={{ duration: 21, repeat: Infinity, ease: "easeInOut", delay: 4 }}>♠</motion.div>
      <motion.div className="absolute left-[40%] top-[90%] text-[#32F3E7] opacity-10 text-6xl font-serif select-none drop-shadow-[0_0_10px_rgba(50,243,231,0.5)]"
        animate={{ y: [0, -15, 0], rotate: [0, 25, 0] }} transition={{ duration: 29, repeat: Infinity, ease: "easeInOut", delay: 6 }}>♦</motion.div>
    </div>
  );
}

function InteractiveParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const mouse = { x: -1000, y: -1000 };

    const colors = ['#32F3E7', '#1DAEFF'];

    class Particle {
      x: number;
      y: number;
      size: number;
      color: string;
      vx: number;
      vy: number;
      baseX: number;
      baseY: number;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.baseX = x;
        this.baseY = y;
        this.size = Math.random() * 1.5 + 0.5;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        // Slow drift
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        // Low opacity for deep space feel
        ctx.globalAlpha = 0.15 + Math.random() * 0.15;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      }

      update() {
        // Natural drift
        this.x += this.vx;
        this.y += this.vy;

        // Wrap around screen
        if (this.x < 0) this.x = canvas!.width;
        if (this.x > canvas!.width) this.x = 0;
        if (this.y < 0) this.y = canvas!.height;
        if (this.y > canvas!.height) this.y = 0;

        // Mouse interaction (repel)
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 120; // Interaction radius

        if (distance < maxDistance) {
          const force = (maxDistance - distance) / maxDistance;
          const angle = Math.atan2(dy, dx);
          // Gently push away
          this.x -= Math.cos(angle) * force * 1.5;
          this.y -= Math.sin(angle) * force * 1.5;
        }

        this.draw();
      }
    }

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];
      // Calculate particle count based on screen size for performance
      const numberOfParticles = Math.floor((canvas.width * canvas.height) / 12000); 
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height));
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => p.update());
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const handleResize = () => {
      init();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    init();
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none -z-30" />;
}
