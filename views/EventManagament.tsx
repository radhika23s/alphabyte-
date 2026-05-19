
import React, { useState } from 'react';
import { Event, EventStatus, User, ParticipationRecord, ParticipationStatus, UserRole } from '../types';
import { Plus, Filter, MoreHorizontal, CheckCircle2, QrCode, FileSpreadsheet, PlayCircle, Archive } from 'lucide-react';

interface EventManagementProps {
  events: Event[];
  setEvents: (events: Event[]) => void;
  participation: ParticipationRecord[];
  setParticipation: (participation: ParticipationRecord[]) => void;
  user: User;
}

const EventManagement: React.FC<EventManagementProps> = ({ events, setEvents, participation, setParticipation, user }) => {
  const [filterStatus, setFilterStatus] = useState<EventStatus | 'ALL'>('ALL');

  const updateStatus = (id: string, status: EventStatus) => {
    setEvents(events.map(e => e.id === id ? { ...e, status } : e));
  };

  const filteredEvents = filterStatus === 'ALL' ? events : events.filter(e => e.status === filterStatus);

  const getStatusStyle = (status: EventStatus) => {
    switch (status) {
      case EventStatus.CREATED: return 'bg-blue-100 text-blue-700';
      case EventStatus.LIVE: return 'bg-emerald-100 text-emerald-700';
      case EventStatus.COMPLETED: return 'bg-slate-100 text-slate-700';
      case EventStatus.ARCHIVED: return 'bg-slate-200 text-slate-500';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  if (user.role === UserRole.STUDENT) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div className="bg-slate-100 p-6 rounded-full mb-4">
          <Filter className="w-12 h-12 text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Events Explorer</h2>
        <p className="text-slate-500 max-w-md mt-2">Discover upcoming opportunities at PCCOE. As a student, you can register for events from the main dashboard.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Unified Events Fabric</h2>
          <p className="text-slate-500">Manage event lifecycles, attendance, and record preservation.</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all">
          <Plus size={20} />
          Create New Event
        </button>
      </div>

      <div className="flex items-center gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {(['ALL', ...Object.values(EventStatus)] as const).map(status => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
              filterStatus === status ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {status.charAt(0) + status.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Event Details</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Participation</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredEvents.map((event) => {
                const regCount = participation.filter(p => p.eventId === event.id).length;
                const attendCount = participation.filter(p => p.eventId === event.id && (p.status === ParticipationStatus.ATTENDED || p.status === ParticipationStatus.CERTIFIED)).length;
                
                return (
                  <tr key={event.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-slate-900">{event.title}</p>
                        <p className="text-xs text-slate-500 mt-1">{event.date} • {event.location}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(event.status)}`}>
                        {event.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500" 
                            style={{ width: `${regCount > 0 ? (attendCount / regCount) * 100 : 0}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-medium text-slate-600">{attendCount}/{regCount}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        {event.status === EventStatus.CREATED && (
                          <button 
                            onClick={() => updateStatus(event.id, EventStatus.LIVE)}
                            className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg"
                            title="Go Live"
                          >
                            <PlayCircle size={18} />
                          </button>
                        )}
                        {event.status === EventStatus.LIVE && (
                          <button 
                            onClick={() => updateStatus(event.id, EventStatus.COMPLETED)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                            title="Complete Event"
                          >
                            <CheckCircle2 size={18} />
                          </button>
                        )}
                        {event.status === EventStatus.COMPLETED && (
                          <button 
                            onClick={() => updateStatus(event.id, EventStatus.ARCHIVED)}
                            className="p-2 text-slate-600 hover:bg-slate-50 rounded-lg"
                            title="Archive"
                          >
                            <Archive size={18} />
                          </button>
                        )}
                        <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg">
                          <MoreHorizontal size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h4 className="text-lg font-bold">Participation Gateway</h4>
              <p className="text-blue-100 text-sm mt-1">Reliable attendance tracking for current live events.</p>
            </div>
            <QrCode size={32} className="text-white/30" />
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 flex items-center justify-between border border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <PlayCircle size={20} />
              </div>
              <div>
                <p className="text-sm font-bold">PCCOE Hackathon 2024</p>
                <p className="text-[10px] text-blue-100">Scanning enabled • 45 marked</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-white text-blue-700 text-xs font-bold rounded-lg hover:bg-blue-50 transition-colors">
              Open Scanner
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h4 className="text-lg font-bold text-slate-900">Automated Certification</h4>
              <p className="text-slate-500 text-sm mt-1">Eligibility based on attendance and contribution records.</p>
            </div>
            <FileSpreadsheet size={32} className="text-slate-200" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/50">
              <span className="text-sm font-medium text-slate-600">Cloud Workshop</span>
              <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full uppercase tracking-tighter">Pending Closure</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-slate-50/50">
              <span className="text-sm font-medium text-slate-600">Swartarang Cultural Fest</span>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full uppercase tracking-tighter">100% Issued</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventManagement;