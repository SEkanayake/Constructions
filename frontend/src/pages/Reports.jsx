import { useState, useEffect } from 'react';
import { getInventoryTransactions, getProjects, getInventory } from '../services/api';

const Reports = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterCategory, setFilterCategory] = useState('ALL');

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const txRes = await getInventoryTransactions();
            const sorted = txRes.data.sort((a,b) => new Date(b.timestamp) - new Date(a.timestamp));
            setTransactions(sorted);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const getTypeColor = (type) => {
        switch(type) {
            case 'ALLOCATED': return 'badge-info';
            case 'CONSUMED': return 'badge-warning';
            case 'RETURNED': return 'badge-success';
            default: return 'badge-neutral';
        }
    };

    const filteredTransactions = filterCategory === 'ALL' 
        ? transactions 
        : transactions.filter(t => t.transactionType === filterCategory);

    return (
        <div className="container mt-4">
            <header className="page-header">
                <div>
                    <h2 className="mb-1">Inventory Audit Ledger</h2>
                    <p className="text-muted">Traceability log for material consumption and asset allocation.</p>
                </div>
                <div className="flex gap-2">
                    <select 
                        className="p-2 border rounded" 
                        value={filterCategory} 
                        onChange={(e) => setFilterCategory(e.target.value)}
                        style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-text)' }}
                    >
                        <option value="ALL">All Transactions</option>
                        <option value="ALLOCATED">Asset Allocations</option>
                        <option value="RETURNED">Asset Returns</option>
                        <option value="CONSUMED">Material Consumption</option>
                    </select>
                </div>
            </header>

            <div className="card p-0" style={{ overflow: 'hidden' }}>
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Timestamp</th>
                                <th>Event Type</th>
                                <th>Target Project / Segment</th>
                                <th>Item Specification</th>
                                <th className="text-right">Qty</th>
                                <th className="text-right">Financial Impact</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="6" className="text-center p-4 text-muted italic">Auditing ledger securely...</td></tr>
                            ) : filteredTransactions.length === 0 ? (
                                <tr><td colSpan="6" className="text-center p-4 text-muted">No transactions found matching criteria.</td></tr>
                            ) : filteredTransactions.map(tx => (
                                <tr key={tx.id}>
                                    <td className="text-sm whitespace-nowrap">
                                        {new Date(tx.timestamp).toLocaleString()}
                                    </td>
                                    <td>
                                        <span className={`status-badge ${getTypeColor(tx.transactionType)}`}>
                                            {tx.transactionType}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="font-semibold text-sm truncate max-w-[200px]" title={tx.project?.name}>
                                            {tx.project?.name || 'Unassigned'}
                                        </div>
                                        <div className="text-xs text-muted truncate max-w-[200px]">
                                            {tx.task?.name || 'N/A'}
                                        </div>
                                        {tx.assignedTo && (
                                            <div className="text-xs text-primary mt-1">
                                                👤 Employee: {tx.assignedTo}
                                            </div>
                                        )}
                                    </td>
                                    <td>
                                        <div className="text-sm">{tx.inventoryItem?.name}</div>
                                        <div className="text-xs text-muted">ID: {tx.inventoryItem?.id.toString().padStart(5, '0')}</div>
                                    </td>
                                    <td className="text-right font-bold">
                                        {tx.quantity} <span className="text-xs font-normal text-muted">{tx.inventoryItem?.unit}</span>
                                    </td>
                                    <td className="text-right">
                                        {tx.costImpact > 0 ? (
                                            <span className="font-bold text-danger">-${tx.costImpact.toFixed(2)}</span>
                                        ) : (
                                            <span className="text-muted text-sm">$0.00</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div className="mt-4 p-3 bg-surface-alt text-xs text-muted rounded-lg border">
                <p>
                    <strong>Integrity Protocol:</strong> This ledger is append-only. Manual adjustments (ADJUSTED) will 
                    be marked distinctly. Asset allocations do not show immediate financial impact until return or rental closure.
                </p>
            </div>
        </div>
    );
};

export default Reports;
