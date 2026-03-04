// Developed by Shivam Gawade
"use client";

import { useState } from 'react';
import { CyberCard } from '@/components/cyber/CyberCard';
import { summarizeProject } from '@/ai/flows/ai-project-summarizer';
import { Button } from '@/components/ui/button';
import { Sparkles, Terminal, Code2 } from 'lucide-react';

const PROJECTS = [
  {
    name: "Career Guidance Intelligence System",
    description: "Developed heuristic logic models to analyze user profiles and recommend career paths based on live industry telemetry.",
    skillsUsed: ["Data Engineering", "Python", "Predictive Analytics"],
    role: "System Architect & Logic Lead",
  },
  {
    name: "SCAS – Smart Classroom Attendance System",
    description: "Web-based protocol for digital attendance management and interface design using SQL-driven backends.",
    skillsUsed: ["HTML", "CSS", "JavaScript", "MySQL", "PHP"],
    role: "System Architect",
  },
  {
    name: "InvestPro – UI/UX Mini Project",
    description: "Engineered a complete investment platform interface focusing on user experience ergonomics and visual consistency.",
    skillsUsed: ["Figma", "UI/UX", "Design Thinking"],
    role: "UI/UX Designer",
  },
  {
    name: "3-Band Analog Audio Equalizer",
    description: "Designed using LM324. Studied frequency response and analog signal processing for high-fidelity audio streams.",
    skillsUsed: ["Electronics", "KiCAD", "Analog Design"],
    role: "Electronics Engineer",
  },
  {
    name: "Smart Proximity Alert System",
    description: "Arduino-based hardware implementation using sensor-based proximity detection with real-time feedback loops.",
    skillsUsed: ["Arduino", "C++", "Electronics"],
    role: "Embedded Systems Developer",
  }
];

export const Projects = () => {
  const [summaries, setSummaries] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<string | null>(null);

  const handleSummarize = async (project: typeof PROJECTS[0]) => {
    setLoading(project.name);
    try {
      const result = await summarizeProject({
        name: project.name,
        description: project.description,
        skillsUsed: project.skillsUsed,
        role: project.role,
      });
      setSummaries(prev => ({ ...prev, [project.name]: result.missionBriefing }));
    } catch (error) {
      console.error("Analysis Error:", error);
    } finally {
      setLoading(null);
    }
  };

  return (
    <section className="py-24 px-6" id="projects">
      <div className="container max-w-6xl">
        <div className="flex justify-between items-end mb-16">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold flex items-center gap-4">
              <span className="text-primary font-code text-xl">02.</span>
              OPERATIONS
            </h2>
            <p className="text-muted-foreground font-code text-sm">ARCHIVE_LOGS: PROJECTS_EXECUTED</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <CyberCard key={idx} className="flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-primary/10 text-primary rounded border border-primary/20">
                  <Code2 className="w-5 h-5" />
                </div>
                <div className="text-[10px] font-code text-muted-foreground uppercase tracking-tighter">
                  ID: PRJ_00{idx + 1}
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-3">{project.name}</h3>
              <p className="text-sm text-muted-foreground mb-6 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.skillsUsed.map(skill => (
                  <span key={skill} className="px-2 py-0.5 bg-muted text-[10px] font-code border border-white/5">
                    {skill}
                  </span>
                ))}
              </div>

              {summaries[project.name] ? (
                <div className="mb-6 p-3 bg-primary/5 border-l-2 border-primary font-code text-[11px] text-primary leading-relaxed animate-in fade-in slide-in-from-left-2">
                  <div className="flex items-center gap-1 mb-1 opacity-70">
                    <Sparkles className="w-3 h-3" />
                    <span>MISSION_BRIEFING:</span>
                  </div>
                  {summaries[project.name]}
                </div>
              ) : (
                <Button 
                  onClick={() => handleSummarize(project)} 
                  disabled={loading === project.name}
                  variant="outline" 
                  size="sm" 
                  className="mb-6 border-primary/30 text-primary hover:bg-primary/10 gap-2 font-code text-[10px]"
                >
                  {loading === project.name ? "PROCESSING..." : "EXTRACT_BRIEFING"}
                  <Sparkles className="w-3 h-3" />
                </Button>
              )}

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-code">
                <span className="text-muted-foreground">ROLE: {project.role}</span>
                <span className="text-primary flex items-center gap-1 cursor-pointer hover:underline">
                  VIEW_DETAILS <Terminal className="w-3 h-3" />
                </span>
              </div>
            </CyberCard>
          ))}
        </div>
      </div>
    </section>
  );
};
