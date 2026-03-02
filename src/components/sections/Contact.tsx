import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';

export const Contact = () => {
  return (
    <section className="py-24 px-6 relative" id="contact">
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold flex items-center gap-4">
              <span className="text-primary font-code text-xl">06.</span>
              ESTABLISH_UPLINK
            </h2>
            <p className="text-muted-foreground max-w-md leading-relaxed">
              Open to internships, collaborations, and learning opportunities. If you have a mission that needs a technical edge, initiate a signal.
            </p>

            <div className="space-y-6 pt-4">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 flex items-center justify-center bg-muted/50 border border-white/10 group-hover:border-primary/50 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div className="font-code">
                  <p className="text-[10px] text-muted-foreground uppercase">Email Protocol</p>
                  <a href="mailto:shivamgawdenoise@gmail.com" className="text-foreground hover:text-primary transition-colors">shivamgawdenoise@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 flex items-center justify-center bg-muted/50 border border-white/10 group-hover:border-primary/50 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div className="font-code">
                  <p className="text-[10px] text-muted-foreground uppercase">Voice Signal</p>
                  <a href="tel:+918459810402" className="text-foreground hover:text-primary transition-colors">+91 8459810402</a>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 flex items-center justify-center bg-muted/50 border border-white/10 group-hover:border-primary/50 transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div className="font-code">
                  <p className="text-[10px] text-muted-foreground uppercase">Geographic Coordinates</p>
                  <span className="text-foreground">Pernem, Goa, 403527</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <a href="https://github.com/ShivamGawade-XS" target="_blank" className="p-4 bg-muted/30 border border-white/5 hover:border-primary/50 transition-all">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/shivam-gawade-96a94031b" target="_blank" className="p-4 bg-muted/30 border border-white/5 hover:border-primary/50 transition-all">
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div className="bg-card/30 p-8 border border-white/5 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -mr-16 -mt-16" />
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-code uppercase text-muted-foreground">Identity Name</label>
                <Input placeholder="GUEST_USER" className="bg-black/40 border-white/10 rounded-none font-code" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-code uppercase text-muted-foreground">Comms Method</label>
                <Input placeholder="email@nexus.com" className="bg-black/40 border-white/10 rounded-none font-code" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-code uppercase text-muted-foreground">Mission Parameters</label>
              <Textarea 
                placeholder="Details of collaboration or inquiry..." 
                className="bg-black/40 border-white/10 rounded-none min-h-[150px] font-code"
              />
            </div>

            <Button className="w-full h-14 bg-primary rounded-none font-headline tracking-widest gap-2 group">
              TRANSMIT_SIGNAL <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 opacity-50">
          <p className="font-code text-[10px]">© 2026 SHIVAM_GAWADE // DESIGNED_FOR_THE_MATRIX</p>
          <div className="flex items-center gap-8 font-code text-[10px]">
            <span className="hover:text-primary cursor-pointer transition-colors">PRIVACY_PROTOCOL</span>
            <span className="hover:text-primary cursor-pointer transition-colors">SYSTEM_TERMS</span>
            <span className="hover:text-primary cursor-pointer transition-colors">ACCESS_LOGS</span>
          </div>
        </div>
      </div>
    </section>
  );
};