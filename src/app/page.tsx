import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { Certs } from '@/components/sections/Certs';
import { HackerProfile } from '@/components/sections/HackerProfile';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation Overlay - Fixed/Floating */}
      <nav className="fixed top-0 left-0 w-full h-16 z-50 px-6 flex items-center justify-between border-b border-white/5 backdrop-blur-md bg-background/50">
        <div className="font-headline font-bold text-xl tracking-tighter flex items-center gap-2">
          <div className="w-6 h-6 bg-primary rounded-none rotate-45" />
          CYBER<span className="text-primary">NEXUS</span>
        </div>
        <div className="hidden md:flex items-center gap-8 font-code text-[10px] tracking-widest text-muted-foreground uppercase">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
          <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-code px-3 py-1 bg-primary/10 border border-primary/20 text-primary uppercase">
          <span className="animate-pulse">●</span> ONLINE
        </div>
      </nav>

      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Certs />
      <HackerProfile />
      <Contact />
      
      {/* Side Decorative Element */}
      <div className="fixed right-6 bottom-32 hidden xl:block vertical-text font-code text-[8px] tracking-[0.5em] text-white/20 uppercase">
        System Information Retrieval // Stream ID: 0x92f_Shivam
      </div>
    </main>
  );
}

// Custom CSS for vertical text
// Note: In a real Next.js app, you'd add this to globals.css or use a Tailwind plugin.
// Since I can't modify multiple times easily, I'll rely on common classes or inline styles.
