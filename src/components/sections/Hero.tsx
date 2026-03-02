// Developed by Shivam Gawade
import { Button } from '@/components/ui/button';
import { Terminal as TerminalIcon, Github, Linkedin, Mail } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(153,51,204,0.1),transparent_70%)]" />
      
      <div className="container max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-code uppercase tracking-widest animate-pulse">
              <span className="w-2 h-2 rounded-full bg-primary" />
              AUTHENTICATION_SUCCESS: SHIVAM_GAWADE
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold leading-tight">
              BUILDING THE <span className="text-primary neon-text">FUTURE</span>
              <br />
              <span className="text-accent">PIXEL BY PIXEL.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light">
              Electronics & Computer Engineering Student | Founder of <span className="text-foreground font-semibold">CodeHive</span> & <span className="text-foreground font-semibold">The Matrix Prime</span>.
              <br />
              <span className="text-sm font-code opacity-70 mt-4 block">
                {'>'} Initializing components: Cybersecurity, Neural Networks, Advanced Web Architecture...
              </span>
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/80 text-white gap-2 font-headline h-14 px-8 rounded-none border-b-4 border-r-4 border-primary/50">
                INITIATE CONTACT <TerminalIcon className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-4 ml-2">
                <a href="https://github.com/ShivamGawade-XS" target="_blank" className="p-3 bg-muted/50 hover:bg-primary/20 border border-white/5 transition-all">
                  <Github className="w-6 h-6" />
                </a>
                <a href="https://www.linkedin.com/in/shivam-gawade-96a94031b" target="_blank" className="p-3 bg-muted/50 hover:bg-primary/20 border border-white/5 transition-all">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="mailto:shivamgawdenoise@gmail.com" className="p-3 bg-muted/50 hover:bg-primary/20 border border-white/5 transition-all">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-4 relative hidden lg:block">
            <div className="w-full aspect-square border-2 border-primary/20 p-4 relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-primary" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-primary" />
              <div className="w-full h-full bg-primary/5 flex items-center justify-center border border-primary/10 overflow-hidden relative">
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                  <div className="grid grid-cols-10 grid-rows-10 h-full w-full">
                    {Array.from({ length: 100 }).map((_, i) => (
                      <div key={i} className="border-[0.5px] border-primary/20" />
                    ))}
                  </div>
                </div>
                <div className="text-primary/20 font-code text-9xl font-black select-none">
                  SG
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-8 -left-8 bg-card border border-primary/30 p-4 font-code text-[10px] space-y-1">
              <p className="text-primary">{'>'} STATUS: ONLINE</p>
              <p className="text-accent">{'>'} LOCATION: PERNEM_GOA</p>
              <p className="text-muted-foreground">{'>'} LAT: 15.71 | LONG: 73.79</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
