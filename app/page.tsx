'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

const accent = 'amber';
const aColors: Record<string, string> = {
  rose: 'border-rose-500 focus:ring-rose-500', sky: 'border-sky-500 focus:ring-sky-500',
  green: 'border-green-500 focus:ring-green-500', amber: 'border-amber-500 focus:ring-amber-500',
  indigo: 'border-indigo-500 focus:ring-indigo-500', purple: 'border-purple-500 focus:ring-purple-500',
  teal: 'border-teal-500 focus:ring-teal-500', red: 'border-red-500 focus:ring-red-500',
  blue: 'border-blue-500 focus:ring-blue-500', fuchsia: 'border-fuchsia-500 focus:ring-fuchsia-500',
};
const aText: Record<string, string> = {
  rose: 'text-rose-400', sky: 'text-sky-400', green: 'text-green-400', amber: 'text-amber-400',
  indigo: 'text-indigo-400', purple: 'text-purple-400', teal: 'text-teal-400', red: 'text-red-400',
  blue: 'text-blue-400', fuchsia: 'text-fuchsia-400',
};
const aBg: Record<string, string> = {
  rose: 'bg-rose-500', sky: 'bg-sky-500', green: 'bg-green-500', amber: 'bg-amber-500',
  indigo: 'bg-indigo-500', purple: 'bg-purple-500', teal: 'bg-teal-500', red: 'bg-red-500',
  blue: 'bg-blue-500', fuchsia: 'bg-fuchsia-500',
};

export default function FirstAidPage() {
  const [emergencyType, setEmergencyType] = useState('Choking / Breathing Emergency');
  const [ageGroup, setAgeGroup] = useState('Adult');
  const [severity, setSeverity] = useState('Moderate — conscious but distressed');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!emergencyType.trim()) { setError('Please select an emergency type.'); return; }
    setError(''); setLoading(true); setOutput('');
    const prompt = `Generate a detailed first aid response guide and emergency protocol for:
- Emergency Type: ${emergencyType}
- Age Group: ${ageGroup}
- Severity: ${severity}
- Additional Context: ${additionalInfo || 'None'}

Include: immediate assessment steps (DRABC — Danger, Response, Airway, Breathing, Circulation), step-by-step first aid response, what NOT to do, warning signs requiring 911/emergency services, follow-up care after emergency is resolved, and a checklist of items to have ready for this emergency type. Format clearly with numbered steps, warnings (⚠️), and critical callouts.`;
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.content);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className={`inline-block px-4 py-1.5 rounded-full ${aBg[accent]} bg-opacity-20 border border-${accent}-500/30 mb-4`}>
            <span className={`text-sm font-medium ${aText[accent]}`}>Emergency Protocol Generator</span>
          </div>
          <h1 className="text-4xl font-bold mb-3">First Aid Response Guide</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Get step-by-step first aid instructions and emergency protocols tailored to your specific situation.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 space-y-5">
            <h2 className={`text-lg font-semibold ${aText[accent]} border-b border-gray-700 pb-2`}>Emergency Details</h2>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Emergency Type *</label>
              <select value={emergencyType} onChange={e => setEmergencyType(e.target.value)}
                className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 ${aColors[accent]} transition`}>
                <option>Choking / Breathing Emergency</option><option>Severe Bleeding</option><option>Burns (Thermal/Chemical)</option>
                <option>Shock</option><option>Heart Attack / Cardiac Emergency</option><option>Stroke (F.A.S.T.)</option>
                <option>Poisoning</option><option>Anaphylaxis / Severe Allergic Reaction</option><option>Fracture / Broken Bone</option>
                <option>Head Injury / Concussion</option><option>Heat Stroke / Hypothermia</option><option>Seizure</option>
                <option>Drowning</option><option>Insect Stings / Bites</option><option>Diabetic Emergency</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Age Group</label>
                <select value={ageGroup} onChange={e => setAgeGroup(e.target.value)}
                  className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 ${aColors[accent]} transition`}>
                  <option>Adult</option><option>Child (1–12)</option><option>Infant (under 1)</option><option>Elderly</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Severity</label>
                <select value={severity} onChange={e => setSeverity(e.target.value)}
                  className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 ${aColors[accent]} transition`}>
                  <option>Mild — conscious and stable</option><option>Moderate — conscious but distressed</option>
                  <option>Severe — altered consciousness</option><option>Critical — unresponsive</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Additional Context</label>
              <textarea value={additionalInfo} onChange={e => setAdditionalInfo(e.target.value)} rows={3} placeholder="Any known medical conditions, medications, allergies, or context about the emergency..."
                className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${aColors[accent]} transition resize-none`} />
            </div>
            {error && <div className="bg-red-900/30 border border-red-700/50 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
            <button onClick={handleGenerate} disabled={loading}
              className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all duration-200 ${loading ? 'bg-gray-700 cursor-not-allowed' : `${aBg[accent]} hover:opacity-90 hover:scale-[1.01] active:scale-[0.99]`}`}>
              {loading ? <span className="flex items-center justify-center gap-2"><svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Generating...</span> : '🚨 Generate Emergency Protocol'}
            </button>
          </div>
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 flex flex-col">
            <h2 className={`text-lg font-semibold ${aText[accent]} border-b border-gray-700 pb-2 mb-4`}>First Aid Protocol</h2>
            <div className="flex-1 overflow-auto">
              {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-200"><ReactMarkdown>{output}</ReactMarkdown></div>
              : <div className="h-full flex flex-col items-center justify-center text-gray-500">
                  <svg className="w-16 h-16 mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                  <p className="text-center text-sm">Your first aid protocol<br/>will appear here.</p>
                </div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
