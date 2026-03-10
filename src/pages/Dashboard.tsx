import { useQuery } from '@tanstack/react-query';
import { api } from '../services/db';
import { Users, Calendar, CheckCircle, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const Dashboard = () => {
    const { data, isLoading } = useQuery({
        queryKey: ['dashboardStats'],
        queryFn: api.getDashboardStats,
    });

    if (isLoading) return <div className="p-8">Loading dashboard...</div>;
    if (!data) return <div className="p-8">Error loading data.</div>;

    const chartData = Object.entries(data.pipelineCounts).map(([name, value]) => ({
        name,
        count: value
    }));

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-slate-800">Dashboard Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Total Leads" value={data.totalLeads} icon={<Users className="w-5 h-5 text-blue-500" />} />
                <StatCard title="Visits Scheduled" value={data.visitsScheduled} icon={<Calendar className="w-5 h-5 text-indigo-500" />} />
                <StatCard title="Bookings Confirmed" value={data.bookingsConfirmed} icon={<CheckCircle className="w-5 h-5 text-emerald-500" />} />
                <StatCard title="Conversion Rate" value={`${data.totalLeads > 0 ? Math.round((data.bookingsConfirmed / data.totalLeads) * 100) : 0}%`} icon={<TrendingUp className="w-5 h-5 text-purple-500" />} />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100">
                <h2 className="text-lg font-semibold text-slate-800 mb-4">Pipeline Distribution</h2>
                <div className="h-80 w-full">
                    {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tickFormatter={(value) => value.length > 10 ? value.substring(0, 10) + '...' : value} />
                                <YAxis axisLine={false} tickLine={false} allowDecimals={false} />
                                <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                <Bar dataKey="count" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-full flex items-center justify-center text-slate-500 bg-slate-50 rounded-md border border-dashed border-slate-200">
                            No data to display. Add leads to see the pipeline distribution.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon }: { title: string, value: string | number, icon: React.ReactNode }) => (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="p-3 bg-slate-50 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
        </div>
    </div>
);
