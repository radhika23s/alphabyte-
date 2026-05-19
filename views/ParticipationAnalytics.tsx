
import React, { useEffect, useState } from 'react';
import { Event, ParticipationRecord, IntelligenceInsight } from '../types';
import { getParticipationIntelligence } from '../geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts';
// Add missing CalendarCheck import from lucide-react
import { Sparkles, BrainCircuit, Lightbulb, TrendingUp, AlertCircle, ChevronRight, Info, CalendarCheck } from 'lucide-react';

interface ParticipationAnalyticsProps {
  events: Event[];
  participation: ParticipationRecord[];
}

const ParticipationAnalytics: React.FC<ParticipationAnalyticsProps> = ({ events, participation }) => {
  const [insight, setInsight] = useState<IntelligenceInsight | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsight = async () => {
      setLoading(true);
      const data = await getParticipationIntelligence(events, participation);
      setInsight(data);
      setLoading(false);
    };
    fetchInsight();
  }, [events, participation]);

  const categoryData = events.reduce((acc, e) => {
    const existing = acc.find(item => item.name === e.category);
    if (existing) existing.value += 1;
    else acc.push({ name: e.category, value: 1 });
    return acc;
  }, [] as { name: string, value: number }[]);

  const registrationTrend = [
    { name: 'Jan', value: 45 },
    { name: 'Feb', value: 82 },
    { name: 'Mar', value: 124 },
    { name: 'Apr', value: 89 },
    { name: 'May', value: 156 },
    { name: 'Jun', value: 92 },
  ];

  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            Participation Intelligence
            <Sparkles className="text-blue-500 w-5 h-5" />
          </h2>
          <p className="text-slate-500">Deep behavioral analytics and predictive participation patterns.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg shadow-sm">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">Real-time Fabric</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <TrendingUp size={20} className="text-blue-500" />
              Registration Growth vs Attendance
            </h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={registrationTrend}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                  <Tooltip 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                  />
                  <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Distribution by Type</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                {categoryData.map((entry, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                    <span className="text-xs text-slate-600 font-medium">{entry.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden group">
              <div className="relative z-10">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <BrainCircuit className="text-blue-400" />
                  Predictive Analysis
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Based on historical trends, the upcoming "Cloud Workshop" is expected to have an 85% attendance rate with high engagement from 3rd-year CS students.
                </p>
                <div className="mt-8 p-4 bg-white/10 rounded-2xl border border-white/10">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-xs text-slate-400 uppercase font-bold tracking-widest">Confidence Score</span>
                    <span className="text-xl font-bold">92%</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-400 w-[92%]"></div>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 transition-transform duration-700">
                <Hexagon size={160} />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-blue-50 border border-blue-100 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-4 right-4 text-blue-200">
              <Lightbulb size={40} />
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-6">Strategic Insights</h3>
            
            {loading ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-4 bg-blue-200/50 rounded-full w-3/4"></div>
                <div className="h-4 bg-blue-200/50 rounded-full w-full"></div>
                <div className="h-4 bg-blue-200/50 rounded-full w-2/3"></div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-1">
                    Summary
                    <Info size={14} />
                  </h4>
                  <p className="text-blue-800 text-sm leading-relaxed font-medium">
                    {insight?.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3">Recommendations</h4>
                  <div className="space-y-3">
                    {insight?.recommendations.map((rec, i) => (
                      <div key={i} className="flex gap-3 items-start bg-white/50 p-3 rounded-xl border border-blue-200/50">
                        <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                          <ChevronRight size={14} />
                        </div>
                        <p className="text-xs text-blue-900 font-bold">{rec}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">Trend Analysis</h4>
                  <p className="text-blue-800 text-sm leading-relaxed">
                    {insight?.trendAnalysis}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Action Items</h3>
            <div className="space-y-4">
              <div className="flex gap-4 p-4 rounded-2xl bg-amber-50 border border-amber-100">
                <AlertCircle className="text-amber-600 shrink-0" size={20} />
                <div>
                  <p className="text-sm font-bold text-amber-900">Issue Delayed Certificates</p>
                  <p className="text-xs text-amber-700 mt-1">24 students awaiting certificates for "Sports Meet 2024".</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 opacity-60">
                <CalendarCheck className="text-slate-400 shrink-0" size={20} />
                <div>
                  <p className="text-sm font-bold text-slate-900">Review Participation Log</p>
                  <p className="text-xs text-slate-500 mt-1">Last audit performed 4 days ago.</p>
                </div>
              </div>
            </div>
            <button className="w-full mt-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors">
              Manage Tasks
            </button>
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

export default ParticipationAnalytics;
