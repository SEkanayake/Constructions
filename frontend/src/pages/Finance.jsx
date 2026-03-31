import { useState, useEffect } from 'react';
import { getInvoices, createInvoice, updateInvoice, deleteInvoice } from '../services/api';

const Finance = () => {
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [newInvoice, setNewInvoice] = useState({ projectTitle: '', amount: 0, status: 'UNPAID', date: new Date().toISOString().split('T')[0] });

    useEffect(() => {
        loadInvoices();
    }, []);

    const loadInvoices = async () => {
        try {
            const res = await getInvoices();
            setInvoices(res.data);
        } catch (error) {
            console.error("Failed to load invoices", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await createInvoice(newInvoice);
            setNewInvoice({ projectTitle: '', amount: 0, status: 'UNPAID', date: new Date().toISOString().split('T')[0] });
            setShowForm(false);
            loadInvoices();
        } catch (error) { console.error(error); }
    };

    const handleStatusUpdate = async (invoice, newStatus) => {
        try {
            await updateInvoice(invoice.id, { ...invoice, status: newStatus });
            loadInvoices();
        } catch (error) { console.error(error); }
    };

    const totalRevenue = invoices.reduce((acc, inv) => acc + (inv.status === 'PAID' ? inv.amount : 0), 0);
    const pendingRevenue = invoices.reduce((acc, inv) => acc + (inv.status === 'UNPAID' ? inv.amount : 0), 0);

    return (
        <div className="container mt-4">
            <header className="page-header">
                <div>
                    <h2 className="mb-1">Financial Operations Ledger</h2>
                    <p className="text-muted">Tracking project invoicing, revenue collection, and receivables.</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className={showForm ? 'btn-secondary' : 'btn-primary'}>
                    {showForm ? 'Cancel' : '📝 New Project Invoice'}
                </button>
            </header>

            {/* Financial Stats Bar */}
            <div className="stats-grid">
                <div className="card stat-card" style={{ borderLeftColor: 'var(--color-success)' }}>
                    <div className="text-xs text-muted font-bold uppercase mb-1">Total Realized Revenue</div>
                    <div className="stat-value text-success">${totalRevenue.toLocaleString()}</div>
                    <div className="text-xs text-muted mt-2">Paid Invoices</div>
                </div>
                <div className="card stat-card" style={{ borderLeftColor: 'var(--color-warning)' }}>
                    <div className="text-xs text-muted font-bold uppercase mb-1">Accounts Receivable</div>
                    <div className="stat-value text-warning">${pendingRevenue.toLocaleString()}</div>
                    <div className="text-xs text-muted mt-2">Awaiting Payment</div>
                </div>
                <div className="card stat-card" style={{ borderLeftColor: 'var(--color-info)' }}>
                    <div className="text-xs text-muted font-bold uppercase mb-1">Active Ledgers</div>
                    <div className="stat-value text-info">{invoices.length}</div>
                    <div className="text-xs text-muted mt-2">Total Generated Documents</div>
                </div>
            </div>

            {showForm && (
                <div className="card mb-4" style={{ backgroundColor: 'var(--color-surface-hover)' }}>
                    <h3 className="mb-3">Initialize New Invoice</h3>
                    <form onSubmit={handleCreate} className="flex flex-col gap-4">
                        <div className="form-group">
                            <label>Project Operational Title</label>
                            <input 
                                placeholder="e.g. Lotus Tower Phase 2" 
                                value={newInvoice.projectTitle} 
                                onChange={e => setNewInvoice({ ...newInvoice, projectTitle: e.target.value })} 
                                required 
                            />
                        </div>
                        <div className="form-row form-row-2">
                            <div className="form-group">
                                <label>Billing Amount ($)</label>
                                <input 
                                    type="number" 
                                    value={newInvoice.amount} 
                                    onChange={e => setNewInvoice({ ...newInvoice, amount: parseFloat(e.target.value) })} 
                                    required 
                                />
                            </div>
                            <div className="form-group">
                                <label>Target Invoice Date</label>
                                <input 
                                    type="date" 
                                    value={newInvoice.date} 
                                    onChange={e => setNewInvoice({ ...newInvoice, date: e.target.value })} 
                                    required 
                                />
                            </div>
                        </div>
                        <div className="flex justify-end gap-2 mt-2">
                            <button type="submit">Commit to Ledger</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="card p-0" style={{ overflow: 'hidden' }}>
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Invoice Details</th>
                                <th>Billing Date</th>
                                <th>Financial Status</th>
                                <th className="text-right">Amount</th>
                                <th className="text-right">Operations</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" className="text-center p-4 text-muted italic">Auditing financial records...</td></tr>
                            ) : invoices.length === 0 ? (
                                <tr><td colSpan="5" className="text-center p-4 text-muted">No financial documents found in the ledger.</td></tr>
                            ) : invoices.map(invoice => (
                                <tr key={invoice.id}>
                                    <td>
                                        <div className="font-semibold">{invoice.projectTitle}</div>
                                        <div className="text-xs text-muted">REF #{invoice.id.toString().padStart(6, '0')}</div>
                                    </td>
                                    <td>{invoice.date}</td>
                                    <td>
                                        <span className={`status-badge ${invoice.status === 'PAID' ? 'badge-success' : 'badge-warning'}`}>
                                            {invoice.status}
                                        </span>
                                    </td>
                                    <td className="text-right font-bold text-lg">
                                        ${invoice.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </td>
                                    <td className="text-right">
                                        <div className="flex justify-end gap-2">
                                            {invoice.status === 'UNPAID' ? (
                                                <button onClick={() => handleStatusUpdate(invoice, 'PAID')} className="btn-success btn-xs">Mark Paid</button>
                                            ) : (
                                                <button onClick={() => handleStatusUpdate(invoice, 'UNPAID')} className="btn-ghost btn-xs">Revert to Unpaid</button>
                                            )}
                                            <button onClick={async () => {
                                                if(confirm('Delete this financial record?')) {
                                                    await deleteInvoice(invoice.id);
                                                    loadInvoices();
                                                }
                                            }} className="btn-danger btn-xs">Archve</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Finance;
