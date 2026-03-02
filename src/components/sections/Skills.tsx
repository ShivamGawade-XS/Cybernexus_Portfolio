import { CyberCard } from '@/components/cyber/CyberCard';
import { ShieldCheck, Cpu, Code, Users, BrainCircuit, Search } from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    title: "CYBERSECURITY",
    icon: ShieldCheck,
    skills: ["API Security", "OWASP Top 10", "OAuth 2.0 / JWT", "Vulnerability Assessment", "Web App Security"]
  },
  {
    title: "AI & MACHINE LEARNING",
    icon: BrainCircuit,
    skills: ["Generative AI", "Prompt Engineering", "NLP", "AI Automation", "AI Dev Workflow"]
  },
  {
    title: "PROGRAMMING",
    icon: Code,
    skills: ["C", "C++", "Python", "JavaScript", "SQL", "PHP"]
  },
  {
    title: "WEB TECH",
    icon: Search,
    skills: ["HTML5 / CSS3", "Responsive Design", "React", "Node.js", "Figma (UI/UX)"]
  },
  {
    title: "LEADERSHIP",
    icon: Users,
    skills: ["Community Building", "Project Management", "Team Leadership", "Strategic Thinking", "Event Management"]
  },
  {
    title: "ELECTRONICS",
    icon: Cpu,
    skills: ["Arduino", "Embedded C", "Analog Design", "KiCAD", "IoT Systems"]
  }
];

export const Skills = () => {
  return (
    <section className="py-24 px-6 bg-muted/10" id="skills">
      <div className="container max-w-6xl">
        <h2 className="text-4xl font-bold mb-16 flex items-center gap-4">
          <span className="text-primary font-code text-xl">03.</span>
          SKILL_MATRIX
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <CyberCard key={idx} variant={idx % 2 === 0 ? 'primary' : 'accent'}>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-foreground/5 rounded text-primary">
                  <cat.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold tracking-widest text-sm uppercase">{cat.title}</h3>
              </div>
              
              <ul className="space-y-3">
                {cat.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center gap-3 group">
                    <div className="w-1.5 h-1.5 bg-primary/40 group-hover:bg-primary transition-colors" />
                    <span className="text-sm font-code text-muted-foreground group-hover:text-foreground transition-colors">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 h-1 w-full bg-white/5 relative overflow-hidden">
                <div 
                  className="absolute top-0 left-0 h-full bg-primary/40" 
                  style={{ width: `${80 + Math.random() * 20}%` }} 
                />
              </div>
            </CyberCard>
          ))}
        </div>
      </div>
    </section>
  );
};