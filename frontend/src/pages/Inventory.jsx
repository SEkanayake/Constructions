import { useState, useEffect } from 'react';
import { getInventory, addInventoryItem, updateInventoryItem, deleteInventoryItem } from '../services/api';

const Inventory = () => {
    const [items, setItems] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [newItem, setNewItem] = useState({ name: '', category: 'CONSUMABLE', quantity: 0, unit: 'pcs', costPerUnit: 0, minStockLevel: '', lifespanCycles: '', assignedTo: '' });

    useEffect(() => {
        loadInventory();
    }, []);

    const loadInventory = async () => {
        try {
            const res = await getInventory();
            setItems(res.data);
        } catch (error) {
            console.error("Failed to load inventory", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await addInventoryItem({
                ...newItem,
                minStockLevel: newItem.minStockLevel === '' ? null : newItem.minStockLevel,
                lifespanCycles: newItem.lifespanCycles === '' ? null : newItem.lifespanCycles,
                assignedTo: newItem.assignedTo === '' ? null : newItem.assignedTo
            });
            setNewItem({ name: '', category: 'CONSUMABLE', quantity: 0, unit: 'pcs', costPerUnit: 0, minStockLevel: '', lifespanCycles: '', assignedTo: '' });
            setShowForm(false);
            loadInventory();
        } catch (error) {
            console.error("Failed to add item", error);
        }
    };

    const handleDelete = async (id) => {
        if (confirm('Permanently remove this item from the construction ledger?')) {
            await deleteInventoryItem(id);
            loadInventory();
        }
    };

    const updateQty = async (item, change) => {
        const updated = { ...item, quantity: Math.max(0, item.quantity + change) };
        try {
            await updateInventoryItem(item.id, updated);
            loadInventory();
        } catch (error) {
            console.error("Failed to update qty", error);
        }
    };

    const getStockStatus = (item) => {
        const threshold = item.minStockLevel != null ? item.minStockLevel : 5;
        const available = item.quantity - (item.allocatedQuantity || 0);

        if (item.quantity === 0) return { label: 'Out of Stock', class: 'badge-danger' };
        if (available <= threshold) return { label: 'Low Available Stock', class: 'badge-warning' };
        if (item.category === 'SEMI_CONSUMABLE' && item.lifespanCycles) {
            if ((item.currentUsageCycles || 0) >= item.lifespanCycles) return { label: 'Replace Soon', class: 'badge-danger' };
        }
        return { label: 'Healthy', class: 'badge-success' };
    };

    const formatCategory = (category) => {
        return category.replace('_', ' ').replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
    };

    return (
        <div className="container mt-4">
            <header className="page-header">
                <div>
                    <h2 className="mb-1">Inventory & Materials</h2>
                    <p className="text-muted">Track construction supplies and machine availability across sites.</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className={showForm ? 'btn-secondary' : 'btn-primary'}>
                    {showForm ? 'Cancel' : '+ New Inventory Record'}
                </button>
            </header>

            {showForm && (
                <div className="card mb-4" style={{ backgroundColor: 'var(--color-surface-hover)' }}>
                    <h3 className="mb-3">Add Material/Tool Record</h3>
                    <form onSubmit={handleAdd} className="flex flex-col gap-4">
                        <div className="form-row form-row-2">
                            <div className="form-group">
                                <label>Item Name</label>
                                <input placeholder="e.g., PVC Pipe 2 inch" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select value={newItem.category} onChange={e => setNewItem({ ...newItem, category: e.target.value })}>
                                    <option value="CONSUMABLE">Consumable (eg. Pipes, Concrete)</option>
                                    <option value="ASSET">Asset (eg. Excavators)</option>
                                    <option value="TOOL">Tool (eg. Wrenches)</option>
                                    <option value="SEMI_CONSUMABLE">Semi-Consumable (eg. Drill bits)</option>
                                    <option value="SAFETY_EQUIPMENT">Safety Equipment</option>
                                </select>
                            </div>
                        </div>
                        
                        {(newItem.category === 'SEMI_CONSUMABLE' || newItem.category === 'SAFETY_EQUIPMENT') && (
                            <div className="form-row form-row-2">
                                {newItem.category === 'SEMI_CONSUMABLE' && (
                                    <div className="form-group">
                                        <label>Lifespan Cycles</label>
                                        <input type="number" placeholder="Estimated uses" value={newItem.lifespanCycles} onChange={e => setNewItem({ ...newItem, lifespanCycles: e.target.value === '' ? '' : parseInt(e.target.value) })} />
                                    </div>
                                )}
                                {newItem.category === 'SAFETY_EQUIPMENT' && (
                                    <div className="form-group">
                                        <label>Assigned To (Employee)</label>
                                        <input type="text" placeholder="Employee Name" value={newItem.assignedTo} onChange={e => setNewItem({ ...newItem, assignedTo: e.target.value })} />
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="form-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
                            <div className="form-group">
                                <label>Initial Quantity</label>
                                <input type="number" value={newItem.quantity} onChange={e => setNewItem({ ...newItem, quantity: parseInt(e.target.value) })} required />
                            </div>
                            <div className="form-group">
                                <label>Unit</label>
                                <input placeholder="e.g., m, pcs, kg" value={newItem.unit} onChange={e => setNewItem({ ...newItem, unit: e.target.value })} required />
                            </div>
                            <div className="form-group">
                                <label>Unit Cost ($)</label>
                                <input type="number" step="0.01" value={newItem.costPerUnit} onChange={e => setNewItem({ ...newItem, costPerUnit: parseFloat(e.target.value) })} required />
                            </div>
                            <div className="form-group">
                                <label>Min Stock (Optional)</label>
                                <input type="number" placeholder="Default: 5" value={newItem.minStockLevel} onChange={e => setNewItem({ ...newItem, minStockLevel: e.target.value === '' ? '' : parseInt(e.target.value) })} />
                            </div>
                        </div>
                        <div className="flex justify-end mt-2">
                            <button type="submit">Submit New Record</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="card p-0" style={{ overflow: 'hidden' }}>
                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Item Specification</th>
                                <th>Category</th>
                                <th>Stock Level</th>
                                <th>Financials</th>
                                <th className="text-right">Operations</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" className="text-center p-4 text-muted italic">Synchronizing with warehouse ledger...</td></tr>
                            ) : items.length === 0 ? (
                                <tr><td colSpan="5" className="text-center p-4 text-muted">No inventory records managed yet.</td></tr>
                            ) : items.map(item => {
                                const status = getStockStatus(item);
                                return (
                                    <tr key={item.id}>
                                        <td>
                                            <div className="font-semibold">{item.name}</div>
                                            <div className="text-xs text-muted">ID: {item.id.toString().padStart(5, '0')}</div>
                                        </td>
                                        <td>
                                            <span className={`status-badge ${item.category === 'ASSET' || item.category === 'TOOL' ? 'badge-info' : 'badge-neutral'}`}>
                                                {formatCategory(item.category)}
                                            </span>
                                            {item.category === 'SAFETY_EQUIPMENT' && item.assignedTo && <div className="text-xs text-muted mt-1">➡ {item.assignedTo}</div>}
                                        </td>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="flex gap-1">
                                                    <button onClick={() => updateQty(item, -1)} className="btn-ghost btn-xs">-</button>
                                                    <div style={{ minWidth: '40px', textAlign: 'center' }}>
                                                        <span className="font-bold">{item.quantity}</span> <span className="text-xs text-muted">{item.unit}</span>
                                                    </div>
                                                    <button onClick={() => updateQty(item, 1)} className="btn-ghost btn-xs">+</button>
                                                </div>
                                                <span className={`status-badge ${status.class}`} style={{ transform: 'scale(0.85)' }}>{status.label}</span>
                                            </div>
                                            {(item.category === 'ASSET' || item.category === 'TOOL') && item.allocatedQuantity > 0 && (
                                                <div className="text-xs text-warning mt-1">({item.allocatedQuantity} currently allocated)</div>
                                            )}
                                            {item.category === 'SEMI_CONSUMABLE' && item.lifespanCycles && (
                                                <div className="text-xs text-muted mt-1">Usage: {item.currentUsageCycles || 0}/{item.lifespanCycles} cycles</div>
                                            )}
                                        </td>
                                        <td>
                                            <div className="text-sm">${item.costPerUnit.toFixed(2)} / {item.unit}</div>
                                            <div className="text-xs text-muted">Val: ${(item.costPerUnit * item.quantity).toLocaleString()}</div>
                                        </td>
                                        <td className="text-right">
                                            <button onClick={() => handleDelete(item.id)} className="btn-danger btn-xs">Retire</button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Logistics Health */}
            {items.some(i => i.quantity <= (i.minStockLevel != null ? i.minStockLevel : 5) && i.quantity > 0) && (
                <div className="mt-4 card" style={{ backgroundColor: 'var(--color-primary-light)', border: '1px solid var(--color-primary)' }}>
                    <p className="text-sm font-medium text-warning-text">
                        ⚠️ <strong>Low Stock Alert:</strong> {items.filter(i => i.quantity <= (i.minStockLevel != null ? i.minStockLevel : 5) && i.quantity > 0).length} items are at or below their threshold. 
                        Automatic replenishment triggers are pending review.
                    </p>
                </div>
            )}
        </div>
    );
};

export default Inventory;
