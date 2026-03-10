import { useQuery } from '@tanstack/react-query';
import { api } from '../services/db';
import { format } from 'date-fns';

export const LeadsList = () => {
    const { data: leads, isLoading } = useQuery({
        queryKey: ['leads'],
        queryFn: api.getLeads
    });

    if (isLoading) return <div className="p-8">Loading leads...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-800">All Leads</h1>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4">Name</th>
                                <th className="px-6 py-4">Phone</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Assigned To</th>
                                <th className="px-6 py-4">Source</th>
                                <th className="px-6 py-4">Created Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {leads?.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                                        No leads found. Create one from the <a href="/capture" className="text-indigo-600 hover:underline">Lead Capture Form</a>.
                                    </td>
                                </tr>
                            )}
                            {leads?.map((lead) => (
                                <tr key={lead.id} className="bg-white border-b hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900">{lead.name}</td>
                                    <td className="px-6 py-4 text-slate-600">{lead.phone}</td>
                                    <td className="px-6 py-4">
                                        <span className="bg-indigo-50 text-indigo-700 font-medium px-2.5 py-1 rounded-full text-xs border border-indigo-100">
                                            {lead.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600">{lead.assignedAgent}</td>
                                    <td className="px-6 py-4 text-slate-500">{lead.source}</td>
                                    <td className="px-6 py-4 text-slate-500">{format(new Date(lead.createdAt), 'MMM d, yyyy')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
