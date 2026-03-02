import { CyberCard } from '@/components/cyber/CyberCard';
import { Briefcase, Users, Calendar, ArrowUpRight } from 'lucide-react';

const EXPERIENCES = [
  {
    title: "Founder",
    organization: "CodeHive",
    period: "Jan 2026 – Present",
    type: "Community Leadership",
    description: "Founded and lead a tech community of 700+ members. Promoting knowledge sharing and project collaboration.",
    highlights: ["700+ active members", "Collaborative learning platform", "Strategic growth management"]
  },
  {
    title: "Founder",
    organization: "The Matrix Prime",
    period: "Dec 2025 – Present",
    type: "Tech Team Lead",
    description: "Led a student-led technical team focused on hands-on project development and peer mentoring.",
    highlights: ["Hands-on project coordination", "Skill development pipeline", "Peer mentoring network"]
  },
  {
    title: "Intern (AI / Data / Web)",
    organization: "Lenovo",
    period: "Jul 2025 – Aug 2025",
    type: "Internship",
    description: "LEAP: NextGen Scholar Program. Worked on AI-powered platforms and interactive visualization dashboards.",
    highlights: ["AI Career Guidance project", "Tableau Dashboard visualization", "Responsive Web App development"]
  }
];

export const Experience = () => {
  return (
    <section className="py-24 px-6" id="experience">
      <div className="container max-w-6xl">
        <h2 className="text-4xl font-bold mb-16 flex items-center gap-4">
          <span className="text-primary font-code text-xl">04.</span>
          EXPERIENCE_LOGS
        </h2>

        <div className="space-y-12 relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-primary/20 hidden md:block" />
          
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className={`relative flex flex-col md:flex-row gap-8 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              {/* Dot on line */}
              <div className="absolute top-0 left-[-4px] md:left-1/2 md:ml-[-5px] w-2.5 h-2.5 bg-primary rounded-full shadow-[0_0_10px_hsl(var(--primary))] z-10 hidden md:block" />
              
              <div className="md:w-1/2">
                <CyberCard variant={idx === 0 ? 'primary' : 'accent'} className="h-full">
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold">{exp.title}</h3>
                      <p className="text-primary font-code text-xs">{exp.organization}</p>
                    </div>
                    <div className="p-2 bg-muted rounded">
                      {exp.type.includes('Community') ? <Users className="w-5 h-5" /> : <Briefcase className="w-5 h-5" />}
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {exp.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] font-code text-accent">
                        <ArrowUpRight className="w-3 h-3" />
                        {h}
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center gap-2 text-[10px] font-code text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    {exp.period}
                  </div>
                </CyberCard>
              </div>
              <div className="md:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};