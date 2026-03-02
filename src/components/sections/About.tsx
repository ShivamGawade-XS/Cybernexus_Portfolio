// Developed by Shivam Gawade
import { CyberCard } from '@/components/cyber/CyberCard';
import { User, GraduationCap, Cpu, Globe } from 'lucide-react';

export const About = () => {
  return (
    <section className="py-24 px-6 relative bg-muted/30" id="about">
      <div className="container max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3 sticky top-24">
            <h2 className="text-4xl font-bold mb-6 flex items-center gap-4">
              <span className="text-primary font-code text-xl">01.</span>
              BIOMETRICS
            </h2>
            <div className="w-32 h-1 bg-primary mb-8" />
            <p className="text-muted-foreground leading-relaxed mb-6">
              Second-year Electronics and Computer Engineering student at Agnel Institute of Technology and Design, Goa University (2024–2028).
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm font-code">
                <User className="w-4 h-4 text-primary" />
                <span>Shivam Gawade</span>
              </div>
              <div className="flex items-center gap-4 text-sm font-code">
                <Globe className="w-4 h-4 text-primary" />
                <span>Pernem, Goa, India</span>
              </div>
              <div className="flex items-center gap-4 text-sm font-code">
                <GraduationCap className="w-4 h-4 text-primary" />
                <span>CGPA: 8.4 (Till 3rd Sem)</span>
              </div>
            </div>
          </div>
          
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            <CyberCard className="md:col-span-2 space-y-4">
              <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                <Cpu className="w-5 h-5" /> MISSION_STATEMENT
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                I focus on technology-driven problem solving, leadership, and hands-on learning. Alongside my academic journey, I lead <span className="text-foreground">CodeHive</span>, a tech community of 700+ members. My technical exposure spans cybersecurity, web development, AI, data analytics, and core electronics. I believe in real-world application over pure theory.
              </p>
            </CyberCard>

            <CyberCard variant="accent" className="space-y-4">
              <h3 className="text-lg font-bold">COMMUNITY_DRIVE</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Founder of The Matrix Prime and CodeHive. Focused on collaboration, peer learning, and creating opportunities for tech enthusiasts to grow together.
              </p>
            </CyberCard>

            <CyberCard variant="accent" className="space-y-4">
              <h3 className="text-lg font-bold">TECH_EVOLUTION</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Completed internships at Lenovo in AI, Data Analytics, and Web Dev. Currently exploring the depths of cybersecurity and emerging tech.
              </p>
            </CyberCard>
          </div>
        </div>
      </div>
    </section>
  );
};
