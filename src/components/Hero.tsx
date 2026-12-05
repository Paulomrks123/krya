import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import kryaLogo from "@/assets/krya-logo.png";

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const artY = useTransform(heroProgress, [0, 1], [0, reduceMotion ? 0 : 105]);
  const artRotate = useTransform(heroProgress, [0, 1], [0, reduceMotion ? 0 : -7]);
  const artScale = useTransform(heroProgress, [0, 1], [1, reduceMotion ? 1 : 0.94]);
  return (
    <section ref={heroRef} id="hero" className="krya-hero relative min-h-[92vh] overflow-hidden">
      <motion.div aria-hidden="true" className="krya-scroll-progress fixed left-0 right-0 top-0 z-[100] h-[2px] origin-left bg-gradient-to-r from-[#522E21] via-[#DF9A73] to-[#B85A3A]" style={{ scaleX: scrollYProgress }} />
      <div className="krya-hero-grain" aria-hidden="true" />
      <header className="krya-topbar section-container relative z-20 flex items-center justify-between py-5 sm:py-7">
        <a href="#hero" aria-label="KRYA início" className="flex items-center gap-3">
          <img src={kryaLogo} alt="KRYA" className="h-10 sm:h-12 w-auto object-contain" />
          <span className="hidden sm:block text-[10px] uppercase tracking-[.34em] text-[#DF9A73]/80">Creative technology studio</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[.18em] text-[#F5E9E1]/65">
          <a className="krya-nav-link" href="#servicos">Serviços</a>
          <a className="krya-nav-link" href="/portfolio">Projetos</a>
          <a className="krya-nav-link" href="#contato">Contato</a>
        </nav>
        <a href="https://wa.me/5561993086986?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20KRYA%20e%20quero%20conversar%20sobre%20um%20projeto." target="_blank" rel="noopener noreferrer" className="krya-top-cta">
          Vamos conversar <ArrowUpRight size={15} />
        </a>
      </header>

      <div className="section-container relative z-10 grid min-h-[76vh] items-center gap-12 py-14 lg:grid-cols-[1.15fr_.85fr] lg:py-20">
        <div className="max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="mb-7 inline-flex items-center gap-3 text-[10px] sm:text-xs uppercase tracking-[.28em] text-[#DF9A73]">
            <span className="h-px w-9 bg-[#B85A3A]" />
            Estratégia, criação & tecnologia
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .12 }} className="krya-display">
            Ideias grandes.
            <br />
            <span className="krya-display-accent">Presença digital</span>
            <br />
            impossível de ignorar.
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .3 }} className="mt-7 max-w-xl text-base leading-relaxed text-[#F5E9E1]/65 sm:text-lg">
            Criamos experiências digitais, plataformas e soluções inteligentes que transformam a maneira como marcas se apresentam, conectam e crescem.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .48 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="https://wa.me/5561993086986?text=Ol%C3%A1%2C%20quero%20tirar%20uma%20ideia%20do%20papel%20com%20a%20KRYA." target="_blank" rel="noopener noreferrer" className="krya-primary-cta">
              Começar um projeto <ArrowUpRight size={17} />
            </a>
            <a href="/portfolio" className="krya-secondary-cta">
              Explorar projetos <ArrowDownRight size={17} />
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }} className="mt-14 flex items-center gap-4 text-[10px] uppercase tracking-[.24em] text-[#F5E9E1]/40">
            <span className="h-px w-12 bg-[#B85A3A]/70" />
            Do conceito à experiência
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: .92, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, delay: .25 }} style={{ y: artY, rotateZ: artRotate, scale: artScale }} className="krya-hero-art relative mx-auto aspect-square w-full max-w-[520px]">
          <div className="krya-orbit krya-orbit-one" />
          <div className="krya-orbit krya-orbit-two" />
          <div className="krya-art-core">
            <span className="krya-art-mark">K</span>
            <span className="krya-art-caption">MAKE<br />IT<br /><i>matter.</i></span>
          </div>
          <div className="krya-art-chip krya-chip-top"><Sparkles size={14} /> DIGITAL CRAFT</div>
          <div className="krya-art-chip krya-chip-bottom">IDEIA <span>→</span> IMPACTO</div>
          <span className="krya-art-index">01 / 04</span>
        </motion.div>
      </div>

      <div className="krya-marquee" aria-label="KRYA — estratégia, design, tecnologia e movimento">
        <div className="krya-marquee-track">
          {Array.from({ length: 4 }).map((_, i) => <span key={i}>ESTRATÉGIA <b>✳</b> DESIGN <b>✳</b> TECNOLOGIA <b>✳</b> MOVIMENTO <b>✳</b> EXPERIÊNCIAS DIGITAIS <b>✳</b></span>)}
        </div>
      </div>
    </section>
  );
};

export default Hero;
