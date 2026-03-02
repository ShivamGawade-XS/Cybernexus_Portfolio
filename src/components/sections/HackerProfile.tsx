// Developed by Shivam Gawade
"use client";

import { useState } from 'react';
import { generateHackerProfile } from '@/ai/flows/hacker-profile-generator';
import { Terminal } from '@/components/cyber/Terminal';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Command, Play, RotateCcw, Activity } from 'lucide-react';

export const HackerProfile = () => {
  const [area, setArea] = useState('');
  const [type, setType] = useState('Internship');
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!area) return;
    setLoading(true);
    try {
      const result = await generateHackerProfile({
        projectArea: area,
        collaborationType: type
      });
      setReport(result.missionObjective);
    } catch (error) {
      console.error(error);
      setReport("/// ERROR: FAILED_TO_RETRIEVE_DATA ///");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 px-6 bg-black/40" id="hacker-profile">
      <div className="container max-w-5xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold uppercase tracking-tighter">Skillset Alignment Matrix</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Input parameters to evaluate system synchronization with specific mission requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6 bg-card/30 p-8 border border-white/5 rounded-none">
            <div className="space-y-2">
              <label className="text-xs font-code uppercase tracking-widest text-primary/70">Target Domain</label>
              <Input 
                placeholder="e.g. Cybersecurity Audit, Fullstack Dev..." 
                className="bg-black/50 border-white/10 rounded-none h-12 font-code"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-code uppercase tracking-widest text-primary/70">Operation Protocol</label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger className="bg-black/50 border-white/10 rounded-none h-12 font-code">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="bg-black/90 border-primary/30 rounded-none font-code">
                  <SelectItem value="Internship">INTERNSHIP</SelectItem>
                  <SelectItem value="Freelance">FREELANCE</SelectItem>
                  <SelectItem value="Mentorship">MENTORSHIP</SelectItem>
                  <SelectItem value="Open Source">OPEN_SOURCE</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              className="w-full h-14 bg-primary rounded-none font-headline tracking-widest gap-2"
              onClick={handleGenerate}
              disabled={loading || !area}
            >
              {loading ? "CALCULATING..." : "RUN_ALIGNMENT_PROTOCOL"} <Play className="w-4 h-4 fill-current" />
            </Button>
            
            <div className="pt-4 flex items-center gap-4 text-xs font-code text-muted-foreground">
              <Activity className="w-4 h-4 text-primary" />
              <span>CORE_ENGINE: ACTIVE</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Terminal title="REPORT_OUTPUT: ALIGNMENT_DATA" className="h-[500px]">
              {report ? (
                <div className="whitespace-pre-wrap animate-in fade-in duration-1000">
                  {report}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-primary/30 opacity-50 space-y-4">
                  <Command className="w-12 h-12" />
                  <p className="font-code text-xs uppercase tracking-[0.2em]">System idle. Awaiting mission parameters...</p>
                </div>
              )}
            </Terminal>
            {report && (
              <Button 
                variant="link" 
                size="sm" 
                className="mt-4 text-primary font-code text-[10px] p-0"
                onClick={() => {setReport(''); setArea('');}}
              >
                <RotateCcw className="w-3 h-3 mr-2" /> RESET_CONSOLE
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
