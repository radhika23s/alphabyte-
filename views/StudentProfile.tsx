import React from 'react';
import { User, Event, ParticipationRecord, ParticipationStatus } from '../types';
import { Award, Briefcase, GraduationCap, Star, Download, ShieldCheck } from 'lucide-react';

interface StudentProfileProps {
  user: User;
  events: Event[];
  participation: ParticipationRecord[];
}

const StudentProfile: React.FC<StudentProfileProps> = ({ user, events, participation }) => {
  const studentRecords = participation.filter(p => p.studentId === user.id);
  const totalEvents = studentRecords.length;
  const certificates = studentRecords.filter(p => p.status === ParticipationStatus.CERTIFIED).length;
  const avgContribution = Math.round(studentRecords.reduce((acc, curr) => acc + curr.contributionScore, 0) / (totalEvents || 1));

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="h-40 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative">
          <div className="absolute -bottom-12 left-8 p-1 bg-white rounded-3xl shadow-xl">
            <img src={user.avatar} alt={user.name} className="w-32 h-32 rounded-2xl object-cover" />
          </div>
        </div>
        <div className="pt-16 pb-8 px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
              <ShieldCheck className="text-blue-500 w-5 h-5" />
            </div>
            <p className="text-slate-500 flex items-center gap-2 mt-1 font-medium">
              <GraduationCap size={18} />
              {user.department} • Class of 2025
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all">
              <Download size={18} />
              Export Transcript
            </button>
            <button className="p-2.5 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-colors">
              <Star size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-slate-100">
          {[
            { label: 'Total Events', value: totalEvents, icon: Briefcase, color: 'text-blue-600' },
            { label: 'Certifications', value: certificates, icon: Award, color: 'text-purple-600' },
            { label: 'Avg Contribution', value: `${avgContribution}%`, icon: Star, color: 'text-amber-600' },
            { label: 'Skill Points', value: '1,240', icon: GraduationCap, color: 'text-emerald-600' },
          ].map((stat, i) => (
            <div key={i} className="p-6 text-center border-r last:border-r-0 border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <div className="flex items-center justify-center gap-2 mt-1">
                <stat.icon size={16} className={stat.color} />
                <span className="text-xl font-bold text-slate-900">{stat.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-slate-900">Participation Timeline</h3>
          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
            {studentRecords.map((record, i) => {
              const event = events.find(e => e.id === record.eventId);
              return (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-50 group-hover:bg-blue-600 group-hover:text-white text-slate-400 shadow transition-all duration-300 z-[1] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <Award size={18} />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-5 rounded-2xl border border-slate-200 shadow-sm group-hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <time className="font-bold text-blue-600 text-xs">{event?.date}</time>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        record.status === ParticipationStatus.CERTIFIED ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {record.status}
                      </span>
                    </div>
                    <div className="text-slate-900 font-bold text-lg mb-1">{event?.title}</div>
                    <p className="text-slate-500 text-sm line-clamp-2">Contribution Score: {record.contributionScore}% - {event?.category}</p>
                    {record.certificateUrl && (
                      <button className="mt-4 flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors">
                        <Download size={14} />
                        Download Certificate
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Competency Map</h3>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              {[
                { label: 'Technical', value: 85, color: 'bg-blue-500' },
                { label: 'Leadership', value: 60, color: 'bg-purple-500' },
                { label: 'Collaboration', value: 92, color: 'bg-emerald-500' },
                { label: 'Social Impact', value: 45, color: 'bg-amber-500' },
              ].map((skill, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm font-semibold mb-1">
                    <span className="text-slate-600">{skill.label}</span>
                    <span className="text-slate-900">{skill.value}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${skill.color}`} style={{ width: `${skill.value}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-600 rounded-2xl p-6 text-white overflow-hidden relative">
            <div className="relative z-10">
              <h4 className="text-lg font-bold">Participation Insight</h4>
              <p className="text-blue-100 text-sm mt-2 leading-relaxed italic">
                "Samruddhi, your participation in Technical Hackathons places you in the top 5% of your class. Consider taking a leadership role in the next workshop."
              </p>
              <div className="mt-4 flex items-center gap-2">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Star size={18} />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider">AI Recommendation</span>
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <Hexagon size={120} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Hexagon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l9 5v10l-9 5-9-5V7l9-5z" />
  </svg>
);

export default StudentProfile;
