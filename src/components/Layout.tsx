import { Link, Outlet } from 'react-router-dom';
import { Home, Users, Trello, Calendar, FileText } from 'lucide-react';

const Sidebar = () => (
    <aside className="w-64 bg-slate-900 min-h-screen text-slate-300 flex flex-col items-center">
        <div className="w-full p-6 text-xl font-bold border-b border-slate-800 text-white flex items-center justify-center gap-2">
            <Home className="w-6 h-6 text-indigo-500" /> Gharpayy CRM
        </div>
        <nav className="flex-1 w-full px-4 py-8 space-y-2">
            <NavItem to="/" icon={<Home className="w-5 h-5" />}>Dashboard</NavItem>
            <NavItem to="/capture" icon={<FileText className="w-5 h-5" />}>Lead Capture</NavItem>
            <NavItem to="/leads" icon={<Users className="w-5 h-5" />}>Leads</NavItem>
            <NavItem to="/pipeline" icon={<Trello className="w-5 h-5" />}>Pipeline</NavItem>
            <NavItem to="/visits" icon={<Calendar className="w-5 h-5" />}>Visits</NavItem>
        </nav>
    </aside>
);

const NavItem = ({ to, icon, children }: { to: string, icon: React.ReactNode, children: React.ReactNode }) => (
    <Link to={to} className="flex items-center gap-3 px-4 py-3 rounded-md hover:bg-slate-800 hover:text-white transition-colors">
        {icon}
        <span>{children}</span>
    </Link>
);

const Header = () => (
    <header className="h-16 bg-white border-b flex items-center px-6 justify-between w-full">
        <h2 className="text-lg font-semibold text-slate-800">Internal CRM</h2>
        <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">A</div>
        </div>
    </header>
);

export const Layout = () => {
    return (
        <div className="flex bg-slate-50 min-h-screen w-full">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Header />
                <main className="p-8 flex-1 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
