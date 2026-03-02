import { CyberCard } from '@/components/cyber/CyberCard';
import { Award, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

const CERTS = [
  {
    name: "API Security Certified Associate",
    issuer: "Wallarm",
    date: "Feb 2026",
    icon: ShieldCheck,
    skills: ["OWASP API Security", "OAuth 2.0", "PenTesting"]
  },
  {
    name: "International Ideathon 2026",
    issuer: "CareerPrep AI",
    date: "Feb 2026",
    icon: Zap,
    skills: ["Problem Solving", "Innovation", "Design Thinking"]
  },
  {
    name: "ChatGPT for Everyone",
    issuer: "GUVI Programming Geeks",
    date: "Feb 2026",
    icon: Award,
    skills: ["Prompt Engineering", "NLP", "GenAI"]
  },
  {
    name: "AI in Action Job Simulation",
    issuer: "Vista Equity Partners",
    date: "Feb 2026",
    icon: CheckCircle2,
    skills: ["Risk Assessment", "Strategic Thinking", "QA"]
  },
  {
    name: "Cyber & Tech Job Simulations",
    issuer: "Deloitte Australia",
    date: "Jan 2026",
    icon: ShieldCheck,
    skills: ["Python", "Software Dev", "Data Structures"]
  }
];

export const Certs = () => {
  return (
    <section className="py-24 px-6 bg-muted/10" id="certs">
      <div className="container max-w-6xl">
        <h2 className="text-4xl font-bold mb-16 flex items-center gap-4">
          <span className="text-primary font-code text-xl">05.</span>
          CREDENTIALS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTS.map((cert, idx) => (
            <div key={idx} className="group relative">
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 rounded-lg" />
              <CyberCard className="h-full flex flex-col items-center text-center py-10">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 border border-primary/20 group-hover:scale-110 transition-transform duration-500">
                  <cert.icon className="w-8 h-8" />
                </div>
                <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">{cert.name}</h3>
                <p className="text-xs text-muted-foreground font-code mb-4">{cert.issuer} • {cert.date}</p>
                
                <div className="flex flex-wrap justify-center gap-2 mt-auto">
                  {cert.skills.slice(0, 3).map(skill => (
                    <span key={skill} className="px-2 py-0.5 bg-foreground/5 text-[9px] font-code border border-white/5 uppercase tracking-tighter">
                      {skill}
                    </span>
                  ))}
                </div>
              </CyberCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};