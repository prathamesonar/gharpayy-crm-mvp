import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import type { DropResult } from '@hello-pangea/dnd';
import { api } from '../services/db';
import type { Lead, LeadStatus } from '../services/db';
import { Clock, MessageSquare, Phone, User, Calendar, MapPin, CheckCircle2, XCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const STAGES: LeadStatus[] = [
    'New Lead', 'Contacted', 'Requirement Collected',
    'Property Suggested', 'Visit Scheduled', 'Visit Completed',
    'Booked', 'Lost'
];

const STAGE_CONFIG: Record<LeadStatus, { color: string, border: string, bg: string, icon: React.ReactNode }> = {
    'New Lead': { color: 'text-blue-600', border: 'border-blue-200', bg: 'bg-blue-50', icon: <User className="w-4 h-4" /> },
    'Contacted': { color: 'text-indigo-600', border: 'border-indigo-200', bg: 'bg-indigo-50', icon: <MessageSquare className="w-4 h-4" /> },
    'Requirement Collected': { color: 'text-violet-600', border: 'border-violet-200', bg: 'bg-violet-50', icon: <Phone className="w-4 h-4" /> },
    'Property Suggested': { color: 'text-purple-600', border: 'border-purple-200', bg: 'bg-purple-50', icon: <MapPin className="w-4 h-4" /> },
    'Visit Scheduled': { color: 'text-amber-600', border: 'border-amber-200', bg: 'bg-amber-50', icon: <Calendar className="w-4 h-4" /> },
    'Visit Completed': { color: 'text-orange-600', border: 'border-orange-200', bg: 'bg-orange-50', icon: <CheckCircle2 className="w-4 h-4" /> },
    'Booked': { color: 'text-emerald-600', border: 'border-emerald-200', bg: 'bg-emerald-50', icon: <CheckCircle2 className="w-4 h-4" /> },
    'Lost': { color: 'text-rose-600', border: 'border-rose-200', bg: 'bg-rose-50', icon: <XCircle className="w-4 h-4" /> },
};

export const Pipeline = () => {
    const queryClient = useQueryClient();
    const { data: leads = [] } = useQuery({
        queryKey: ['leads'],
        queryFn: api.getLeads
    });

    const [localLeads, setLocalLeads] = useState<Lead[]>([]);

    useEffect(() => {
        setLocalLeads(leads);
    }, [leads]);

    const updateStatusMutation = useMutation({
        mutationFn: ({ leadId, status }: { leadId: string, status: LeadStatus }) =>
            api.updateLeadStatus(leadId, status),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['leads'] });
            queryClient.invalidateQueries({ queryKey: ['dashboardStats'] });
        }
    });

    const onDragEnd = (result: DropResult) => {
        if (!result.destination) return;
        const { source, destination, draggableId } = result;
        if (source.droppableId === destination.droppableId) return;

        const newStatus = destination.droppableId as LeadStatus;

        setLocalLeads(prev => prev.map(lead =>
            lead.id === draggableId ? { ...lead, status: newStatus } : lead
        ));
        updateStatusMutation.mutate({ leadId: draggableId, status: newStatus });
    };

    const leadsByStage = STAGES.reduce((acc, stage) => {
        acc[stage] = localLeads.filter(l => l.status === stage);
        return acc;
    }, {} as Record<LeadStatus, Lead[]>);

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <div className="mb-6 flex justify-between items-center shrink-0">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Sales Pipeline</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage and track your active leads across all stages.</p>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto pb-4 custom-scrollbar">
                <DragDropContext onDragEnd={onDragEnd}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full items-start pr-2">
                        {STAGES.map((stage) => (
                            <div key={stage} className="flex flex-col bg-slate-50/80 backdrop-blur-sm border border-slate-200/60 rounded-xl shadow-sm overflow-hidden h-full max-h-[45vh]">
                                <div className={`p-4 border-b ${STAGE_CONFIG[stage].border} bg-white flex justify-between items-center relative overflow-hidden`}>
                                    <div className={`absolute top-0 left-0 w-1 h-full ${STAGE_CONFIG[stage].bg.replace('50', '500')}`} />
                                    <div className="flex items-center gap-2 relative z-10">
                                        <div className={`p-1.5 rounded-md ${STAGE_CONFIG[stage].bg} ${STAGE_CONFIG[stage].color}`}>
                                            {STAGE_CONFIG[stage].icon}
                                        </div>
                                        <span className="font-semibold text-slate-800 text-sm">{stage}</span>
                                    </div>
                                    <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2.5 py-1 rounded-full border border-slate-200">
                                        {leadsByStage[stage]?.length || 0}
                                    </span>
                                </div>

                                <Droppable droppableId={stage}>
                                    {(provided, snapshot) => (
                                        <div
                                            ref={provided.innerRef}
                                            {...provided.droppableProps}
                                            className={`flex-1 p-3 overflow-y-auto space-y-3 transition-colors ${snapshot.isDraggingOver ? 'bg-slate-100/80 ring-inset ring-2 ring-indigo-500/10' : ''}`}
                                            style={{ minHeight: '200px' }}
                                        >
                                            {leadsByStage[stage]?.map((lead, index) => (
                                                <Draggable key={lead.id} draggableId={lead.id} index={index}>
                                                    {(provided, snapshot) => (
                                                        <div
                                                            ref={provided.innerRef}
                                                            {...provided.draggableProps}
                                                            {...provided.dragHandleProps}
                                                            className={`bg-white p-4 rounded-lg shadow-sm border transition-all duration-200 group ${snapshot.isDragging
                                                                ? 'shadow-xl border-indigo-400 rotate-2 scale-105 z-50 ring-4 ring-indigo-500/10'
                                                                : 'border-slate-200 hover:border-slate-300 hover:shadow-md'
                                                                }`}
                                                        >
                                                            <div className="flex justify-between items-start mb-2">
                                                                <div className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                                                                    {lead.name}
                                                                </div>
                                                                <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border ${lead.source === 'WhatsApp' ? 'bg-green-50 text-green-700 border-green-200' :
                                                                    lead.source === 'Website forms' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                                                        'bg-slate-50 text-slate-700 border-slate-200'
                                                                    }`}>
                                                                    {lead.source}
                                                                </span>
                                                            </div>
                                                            <div className="text-xs text-slate-500 mb-4 font-medium flex items-center gap-1">
                                                                {lead.phone}
                                                            </div>

                                                            <div className="flex justify-between items-center text-xs mt-4 pt-3 border-t border-slate-100">
                                                                <div className="flex items-center gap-1.5 text-slate-400">
                                                                    <Clock className="w-3.5 h-3.5" />
                                                                    <span>{formatDistanceToNow(new Date(lead.createdAt))}</span>
                                                                </div>
                                                                <div className="flex items-center gap-2">
                                                                    <span className="text-slate-500 font-medium text-[10px] uppercase">Assignee</span>
                                                                    <div
                                                                        className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-100 to-indigo-200 text-indigo-700 flex items-center justify-center font-bold text-[10px] border border-indigo-300 ring-2 ring-white shadow-sm"
                                                                        title={lead.assignedAgent}
                                                                    >
                                                                        {lead.assignedAgent.split(' ').map(n => n[0]).join('')}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                </Draggable>
                                            ))}
                                            {provided.placeholder}
                                        </div>
                                    )}
                                </Droppable>
                            </div>
                        ))}
                    </div>
                </DragDropContext>
            </div>
            {/* Inject custom scrollbar CSS just for this component to keep it clean */}
            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    height: 8px;
                    width: 8px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background-color: #cbd5e1;
                    border-radius: 20px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background-color: #94a3b8;
                }
            `}</style>
        </div>
    );
};
