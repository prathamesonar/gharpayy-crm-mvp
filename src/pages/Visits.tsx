import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/db';
import type { Visit } from '../services/db';
import { format } from 'date-fns';

export const Visits = () => {
    const queryClient = useQueryClient();
    const [showModal, setShowModal] = useState(false);
    const [leadId, setLeadId] = useState('');
    const [property, setProperty] = useState('');
    const [visitDate, setVisitDate] = useState('');

    const { data: visits = [] } = useQuery({ queryKey: ['visits'], queryFn: api.getVisits });
    const { data: leads = [] } = useQuery({ queryKey: ['leads'], queryFn: api.getLeads });

    const scheduleMutation = useMutation({
        mutationFn: () => api.scheduleVisit({ leadId, property, visitDate }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['visits'] });
            queryClient.invalidateQueries({ queryKey: ['leads'] });
            setShowModal(false);
            setLeadId(''); setProperty(''); setVisitDate('');
        }
    });

    const outcomeMutation = useMutation({
        mutationFn: ({ id, outcome }: { id: string, outcome: Visit['outcome'] }) => api.updateVisitOutcome(id, outcome),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['visits'] });
            queryClient.invalidateQueries({ queryKey: ['leads'] });
            queryClient.invalidateQueries({ queryKey: ['dashboardStats'] });
        }
    });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-800">Visit Scheduling</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors"
                >
                    Schedule New Visit
                </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {visits.length === 0 && (
                    <div className="col-span-full p-8 text-center bg-white rounded-lg border border-dashed border-slate-300 text-slate-500">
                        No visits scheduled yet.
                    </div>
                )}

                {visits.map(visit => {
                    const lead = leads.find(l => l.id === visit.leadId);
                    return (
                        <div key={visit.id} className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-semibold text-slate-900">{lead?.name || 'Unknown Lead'}</h3>
                                    <p className="text-sm text-slate-500">{lead?.phone}</p>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full font-medium ${visit.outcome === 'Pending' ? 'bg-amber-100 text-amber-700' :
                                    visit.outcome === 'Booked' ? 'bg-green-100 text-green-700' :
                                        visit.outcome === 'Not Interested' ? 'bg-red-100 text-red-700' :
                                            'bg-blue-100 text-blue-700'
                                    }`}>
                                    {visit.outcome}
                                </span>
                            </div>

                            <div className="space-y-2 mb-4">
                                <div className="text-sm flex gap-2"><span className="text-slate-500 w-16">Property:</span> <span className="font-medium text-slate-700">{visit.property}</span></div>
                                <div className="text-sm flex gap-2"><span className="text-slate-500 w-16">Date:</span> <span className="font-medium text-slate-700">{format(new Date(visit.visitDate), 'MMM d, yyyy h:mm a')}</span></div>
                            </div>

                            {visit.outcome === 'Pending' && (
                                <div className="flex gap-2 border-t pt-4">
                                    <button onClick={() => outcomeMutation.mutate({ id: visit.id, outcome: 'Booked' })} className="flex-1 bg-green-50 hover:bg-green-100 text-green-700 py-1.5 rounded text-xs font-semibold transition-colors">Book</button>
                                    <button onClick={() => outcomeMutation.mutate({ id: visit.id, outcome: 'Considering' })} className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-700 py-1.5 rounded text-xs font-semibold transition-colors">Considering</button>
                                    <button onClick={() => outcomeMutation.mutate({ id: visit.id, outcome: 'Not Interested' })} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 rounded text-xs font-semibold transition-colors">Lost</button>
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
                        <div className="p-4 border-b">
                            <h2 className="text-lg font-semibold text-slate-800">Schedule Visit</h2>
                        </div>
                        <div className="p-4 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Select Lead</label>
                                <select value={leadId} onChange={e => setLeadId(e.target.value)} className="w-full border rounded-md p-2 bg-white">
                                    <option value="">-- Choose Lead --</option>
                                    {leads.map(l => <option key={l.id} value={l.id}>{l.name} ({l.status})</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Property</label>
                                <select value={property} onChange={e => setProperty(e.target.value)} className="w-full border rounded-md p-2 bg-white">
                                    <option value="">-- Choose Property --</option>
                                    <option value="Gharpayy Koramangala">Gharpayy Koramangala</option>
                                    <option value="Gharpayy HSR Layout">Gharpayy HSR Layout</option>
                                    <option value="Gharpayy Indiranagar">Gharpayy Indiranagar</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Date & Time</label>
                                <input type="datetime-local" value={visitDate} onChange={e => setVisitDate(e.target.value)} className="w-full border rounded-md p-2" />
                            </div>
                        </div>
                        <div className="p-4 border-t bg-slate-50 flex justify-end gap-2">
                            <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded text-sm text-slate-600 hover:bg-slate-200 font-medium">Cancel</button>
                            <button
                                onClick={() => scheduleMutation.mutate()}
                                disabled={!leadId || !property || !visitDate || scheduleMutation.isPending}
                                className="px-4 py-2 rounded text-sm bg-indigo-600 text-white hover:bg-indigo-700 font-medium disabled:opacity-50"
                            >
                                Schedule Visit
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
