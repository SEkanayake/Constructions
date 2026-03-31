import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    return (
        <div className="container mt-4">
            <header className="page-header">
                <div>
                    <h2 className="mb-1">Enterprise Dashboard</h2>
                    <p className="text-muted">Manage construction operations, feasibility, and logistics.</p>
                </div>
            </header>

            <div className="dashboard-grid">
                <Link to="/admin/orders" className="card dashboard-card card-interactive">
                    <div className="icon-blue">📋</div>
                    <h3>Customer Requests</h3>
                    <p className="text-muted text-sm">Manage Phase 1 engagement and feasibility reviews.</p>
                </Link>

                <Link to="/admin/projects" className="card dashboard-card card-interactive">
                    <div className="icon-blue">🏗️</div>
                    <h3>Project Operations</h3>
                    <p className="text-muted text-sm">Full lifecycle control: Planning, WBS, and Execution.</p>
                </Link>

                <Link to="/admin/inventory" className="card dashboard-card card-interactive">
                    <div className="icon-blue">📦</div>
                    <h3>Stock & Logistics</h3>
                    <p className="text-muted text-sm">Material inventory, consumption tracking, and alerts.</p>
                </Link>

                <Link to="/admin/reports" className="card dashboard-card card-interactive">
                    <div className="icon-blue">📜</div>
                    <h3>Audit Ledger</h3>
                    <p className="text-muted text-sm">Traceability log for material consumption and asset allocation.</p>
                </Link>

                <Link to="/admin/finance" className="card dashboard-card card-interactive">
                    <div className="icon-blue">💰</div>
                    <h3>Financial Control</h3>
                    <p className="text-muted text-sm">Profitability analysis, invoices, and expense ledger.</p>
                </Link>
            </div>

            {/* Platform Overview Info */}
            <div className="card-primary card mt-4" style={{ position: 'relative' }}>
                <h3 className="mb-2" style={{ color: 'var(--color-primary)' }}>Operational Integrity</h3>
                <div className="flex flex-wrap gap-4 mt-2">
                    <div className="flex-1 min-w-[200px]">
                        <p className="font-semibold text-primary mb-1">Resource Guards</p>
                        <p className="text-sm text-muted">The system prevents double-booking of equipment and unauthorized resource allocation.</p>
                    </div>
                    <div className="flex-1 min-w-[200px]">
                        <p className="font-semibold text-success mb-1">Traceability</p>
                        <p className="text-sm text-muted">Full audit trail between work segments and material consumption records.</p>
                    </div>
                    <div className="flex-1 min-w-[200px]">
                        <p className="font-semibold text-accent mb-1">Cost Control</p>
                        <p className="text-sm text-muted">Real-time comparison between estimated budget and actual project costs.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
