import { useState, useEffect } from 'react';
import { getOrders, updateOrder, deleteOrder } from '../services/api';

const OrderList = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            const res = await getOrders();
            setOrders(res.data);
        } catch (error) {
            console.error("Failed to load orders", error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatus = async (order, newStatus) => {
        try {
            await updateOrder(order.id, { ...order, status: newStatus });
            loadOrders();
        } catch (e) { console.error(e); }
    };

    const handleDelete = async (id) => {
        if (confirm('Permanently redact this customer request from the enterprise logs?')) {
            await deleteOrder(id);
            loadOrders();
        }
    };

    return (
        <div className="container mt-4">
            <header className="page-header">
                <div>
                    <h2 className="mb-1">Service Engagement Portal</h2>
                    <p className="text-muted">Phase 1: Customer requests and feasibility reviews.</p>
                </div>
                <div className="badge-info status-badge">
                    {orders.filter(o => o.status === 'PENDING').length} Active Reviews
                </div>
            </header>

            <div className="card p-0" style={{ overflow: 'hidden' }}>
                <div className="table-wrapper">
                    <table className="table-header-blue">
                        <thead>
                            <tr>
                                <th>Requester Details</th>
                                <th>Project Scope Description</th>
                                <th>Phase 1 Status</th>
                                <th className="text-right">Operational Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="4" className="text-center p-4 text-muted italic">Retrieving customer engagement logs...</td></tr>
                            ) : orders.length === 0 ? (
                                <tr><td colSpan="4" className="text-center p-4 text-muted">No pending project requests in the backlog.</td></tr>
                            ) : orders.map(order => (
                                <tr key={order.id}>
                                    <td style={{ minWidth: '220px' }}>
                                        <div className="font-bold">{order.name}</div>
                                        <div className="text-xs text-primary">{order.email}</div>
                                        <div className="text-xs text-muted">{order.phone}</div>
                                        <div className="text-xs text-secondary mt-1 italic">{order.address}</div>
                                    </td>
                                    <td>
                                        <p className="text-sm line-clamp-2" title={order.description}>
                                            {order.description}
                                        </p>
                                    </td>
                                    <td>
                                        <span className={`status-badge ${order.status === 'APPROVED' ? 'badge-success' : order.status === 'REJECTED' ? 'badge-danger' : 'badge-warning'}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="text-right">
                                        <div className="flex justify-end gap-2">
                                            {order.status === 'PENDING' && (
                                                <>
                                                    <button onClick={() => handleStatus(order, 'APPROVED')} className="btn-success btn-xs">Approve</button>
                                                    <button onClick={() => handleStatus(order, 'REJECTED')} className="btn-ghost btn-xs text-danger">Reject</button>
                                                </>
                                            )}
                                            <button onClick={() => handleDelete(order.id)} className="btn-danger btn-xs">Redact</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-4 p-3 bg-surface-alt text-xs text-muted rounded-lg border">
                <p>
                    <strong>Traceability Protocol:</strong> Approved requests are eligible for conversion into Operational Projects. 
                    Rejected requests are kept for audit purposes unless redacted by an administrator.
                </p>
            </div>
        </div>
    );
};

export default OrderList;
