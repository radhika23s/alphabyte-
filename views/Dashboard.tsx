import React from 'react';
import { Event, ParticipationRecord, User, EventStatus, ParticipationStatus } from '../types';
import { Users, CalendarCheck, Award, Zap, TrendingUp, Clock } from 'lucide-react';

interface DashboardProps {
  events: Event[];
  participation: ParticipationRecord[];
  user: User;
}

const Dashboard: React.FC<DashboardProps> = ({ events, participation, user }) => {
  const stats = [
    { label: 'Active Events', value: events.filter(e => e.status === EventStatus.LIVE).length, icon: Zap, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Total Participation', value: participation.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Attendance Rate', value: '78%', icon: CalendarCheck, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Certificates Issued', value: participation.filter(p => p.status === ParticipationStatus.CERTIFIED).length, icon: Award, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Welcome back, {user.name}</h2>
        <p className="text-slate-500">Here's the latest participation intelligence from the PCCOE Fabric.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                  <h3 className="text-2xl font-bold mt-1 text-slate-900">{stat.value}</h3>
                </div>
                <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                  <Icon size={24} />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-xs font-medium text-green-600">
                <TrendingUp size={14} />
                <span>+12% from last month</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900">Featured Live Events</h3>
            <button className="text-blue-600 text-sm font-semibold hover:underline">View All</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.filter(e => e.status === EventStatus.LIVE).map((event) => (
              <div key={event.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden group hover:border-blue-500 transition-colors">
                <div className="h-32 bg-slate-100 relative overflow-hidden">
                  <img src={`https://picsum.photos/seed/${event.id}/400/200`} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-blue-600 text-[10px] font-bold uppercase rounded-full tracking-wider shadow-sm">
                      {event.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-slate-900 text-lg mb-2">{event.title}</h4>
                  <p className="text-slate-500 text-sm line-clamp-2 mb-4">{event.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2 text-slate-400 text-xs">
                      <Clock size={14} />
                      <span>{event.date}</span>
                    </div>
                    <button className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition-colors">
                      Register Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900">Recent Activity</h3>
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="space-y-6">
              {participation.slice(0, 4).map((record, i) => {
                const event = events.find(e => e.id === record.eventId);
                return (
                  <div key={i} className="flex gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      record.status === ParticipationStatus.CERTIFIED ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {record.status === ParticipationStatus.CERTIFIED ? <Award size={18} /> : <CalendarCheck size={18} />}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 leading-tight">
                        {record.status === ParticipationStatus.CERTIFIED ? 'Certificate issued for' : 'Registration confirmed for'} {event?.title}
                      </p>
                      <p className="text-xs text-slate-500 mt-1">{record.registrationDate}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <button className="w-full mt-8 py-3 bg-slate-50 text-slate-600 text-sm font-bold rounded-xl hover:bg-slate-100 transition-colors">
              View Audit Log
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
