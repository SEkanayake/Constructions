import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
    getProject, updateProject,
    getProjectTasks, createProjectTask, updateProjectTask,
    getInventory, getTaskMaterials, addTaskMaterial, removeTaskMaterial
} from '../services/api';

const ProjectDetails = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [inventory, setInventory] = useState([]);
    const [inventoryMap, setInventoryMap] = useState({});

    // UI States
    const [newTaskName, setNewTaskName] = useState('');
    const [editingProject, setEditingProject] = useState(false);
    const [projectForm, setProjectForm] = useState({});
    const [expandedTask, setExpandedTask] = useState(null);
    const [taskMaterials, setTaskMaterials] = useState({});
    const [newMaterial, setNewMaterial] = useState({ itemId: '', qty: 1 });
    const [activeTab, setActiveTab] = useState('kanban');

    useEffect(() => {
        loadData();
        loadInventory();
    }, [id]);

    const loadData = async () => {
        try {
            const projRes = await getProject(id);
            setProject(projRes.data);
            setProjectForm(projRes.data);

            const taskRes = await getProjectTasks(id);
            setTasks(taskRes.data);

            const mats = {};
            for (const task of taskRes.data) {
                const matRes = await getTaskMaterials(task.id);
                mats[task.id] = matRes.data;
            }
            setTaskMaterials(mats);
        } catch (error) {
            console.error("Failed to load project data", error);
        }
    };

    const loadInventory = async () => {
        try {
            const res = await getInventory();
            setInventory(res.data);
            const map = {};
            res.data.forEach(i => map[i.id] = i);
            setInventoryMap(map);
        } catch (e) { console.error(e); }
    };

    const handleUpdateProject = async (e) => {
        e.preventDefault();
        try {
            await updateProject(id, projectForm);
            setProject(projectForm);
            setEditingProject(false);
        } catch (error) {
            console.error("Failed to update project", error);
        }
    };

    const handleAddTask = async (e) => {
        e.preventDefault();
        if (!newTaskName.trim()) return;
        try {
            await createProjectTask(id, { name: newTaskName, description: '', status: 'TODO' });
            setNewTaskName('');
            loadData();
        } catch (error) {
            console.error("Failed to add task", error);
        }
    };

    const handleUpdateStatus = async (task, newStatus) => {
        try {
            await updateProjectTask(task.id, { ...task, status: newStatus });
            loadData();
        } catch (error) {
            console.error("Failed to update status", error);
        }
    };

    const handleAddMaterial = async (taskId) => {
        if (!newMaterial.itemId) return;
        try {
            await addTaskMaterial(taskId, {
                inventoryItem: { id: newMaterial.itemId },
                quantityRequired: newMaterial.qty
            });
            const matRes = await getTaskMaterials(taskId);
            setTaskMaterials(prev => ({ ...prev, [taskId]: matRes.data }));
            setNewMaterial({ itemId: '', qty: 1 });
        } catch (error) {
            console.error("Failed to add material", error);
        }
    };

    const handleRemoveMaterial = async (taskId, matId) => {
        try {
            await removeTaskMaterial(matId);
            const matRes = await getTaskMaterials(taskId);
            setTaskMaterials(prev => ({ ...prev, [taskId]: matRes.data }));
        } catch (error) { console.error(error); }
    };

    const getMaterialCost = (m) => {
        const item = inventoryMap[m.inventoryItem.id];
        if (!item) return 0;
        if (item.category === 'ASSET' || item.category === 'TOOL' || item.category === 'SAFETY_EQUIPMENT') {
            return 0; // Estimation cost is 0, rental/usage billed separately
        }
        return item.costPerUnit * m.quantityRequired;
    };

    const calculateTotalEstimation = () => {
        let total = 0;
        Object.values(taskMaterials).forEach(mats => {
            mats.forEach(m => {
                const cost = inventoryMap[m.inventoryItem.id]?.costPerUnit || 0;
                total += cost * m.quantityRequired;
            });
        });
        return total;
    };

    if (!project) return <div className="container p-4 text-center">Loading operational data...</div>;

    return (
        <div className="container mt-4">
            {/* Project Header */}
            <div className="mb-4">
                {editingProject ? (
                    <div className="card">
                        <header className="page-header mb-3">
                            <h2 className="mb-0">Edit Operational Specs</h2>
                        </header>
                        <form onSubmit={handleUpdateProject} className="flex flex-col gap-4">
                            <div className="form-group">
                                <label>Project Name</label>
                                <input value={projectForm.name} onChange={e => setProjectForm({ ...projectForm, name: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Operational Description</label>
                                <textarea value={projectForm.description} onChange={e => setProjectForm({ ...projectForm, description: e.target.value })} rows="3" />
                            </div>
                            <div className="form-row form-row-2">
                                <div className="form-group">
                                    <label>Allocated Budget ($)</label>
                                    <input type="number" value={projectForm.budget} onChange={e => setProjectForm({ ...projectForm, budget: parseFloat(e.target.value) })} />
                                </div>
                                <div className="form-group">
                                    <label>Project Status</label>
                                    <select value={projectForm.status} onChange={e => setProjectForm({ ...projectForm, status: e.target.value })}>
                                        <option value="PLANNED">Planned</option>
                                        <option value="IN_PROGRESS">In Progress</option>
                                        <option value="ON_HOLD">On Hold</option>
                                        <option value="COMPLETED">Completed</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button type="submit" className="btn-primary">Commit Changes</button>
                                <button type="button" onClick={() => setEditingProject(false)} className="btn-secondary">Cancel</button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <div className="flex justify-between items-start flex-wrap gap-4">
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <h1 className="mb-0">{project.name}</h1>
                                <span className={`status-badge badge-${project.status === 'IN_PROGRESS' ? 'info' : 'success'}`}>
                                    {project.status.replace('_', ' ')}
                                </span>
                            </div>
                            <p className="text-secondary">{project.description}</p>
                            <div className="flex gap-4 mt-2 text-sm text-muted">
                                <span><strong>ID:</strong> {id}</span>
                                <span><strong>Budget:</strong> ${project.budget?.toLocaleString()}</span>
                                <span className="text-success font-semibold"><strong>Est. Material Cost:</strong> ${calculateTotalEstimation().toLocaleString()}</span>
                                <span><strong>Start:</strong> {project.startDate || 'Unscheduled'}</span>
                            </div>
                        </div>
                        <button onClick={() => setEditingProject(true)} className="btn-secondary btn-sm">
                            ✏ Edit Specifications
                        </button>
                    </div>
                )}
            </div>

            {/* Navigation Tabs */}
            <div className="tabs">
                <button 
                    onClick={() => setActiveTab('kanban')} 
                    className={`tab-btn ${activeTab === 'kanban' ? 'active' : ''}`}
                >
                    Work Breakdown (Kanban)
                </button>
                <button 
                    onClick={() => setActiveTab('estimation')} 
                    className={`tab-btn ${activeTab === 'estimation' ? 'active' : ''}`}
                >
                    Financial Estimation
                </button>
            </div>

            {activeTab === 'kanban' ? (
                <>
                    <div className="card mb-4" style={{ backgroundColor: 'var(--color-surface-hover)' }}>
                        <h4 className="mb-3">Register New Work Segment</h4>
                        <form onSubmit={handleAddTask} className="flex gap-3">
                            <div className="flex-1">
                                <input 
                                    value={newTaskName} 
                                    onChange={e => setNewTaskName(e.target.value)} 
                                    placeholder="Enter activity (e.g., Pressure Testing)" 
                                    required 
                                />
                            </div>
                            <button type="submit" className="btn-primary">Add Segment</button>
                        </form>
                    </div>

                    <div className="kanban-board">
                        {['TODO', 'IN_PROGRESS', 'DONE'].map(status => (
                            <div key={status} className="kanban-column">
                                <h4 className="kanban-column-title">{status.replace('_', ' ')}</h4>
                                <div className="flex flex-col gap-3">
                                    {tasks.filter(t => t.status === status).map(task => (
                                        <div key={task.id} className="kanban-card">
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="font-semibold text-sm">{task.name}</div>
                                                <button 
                                                    onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)} 
                                                    className="btn-ghost btn-xs"
                                                >
                                                    {expandedTask === task.id ? 'Hide' : 'Materials'}
                                                </button>
                                            </div>

                                            {expandedTask === task.id && (
                                                <div className="material-section">
                                                    <div className="material-section-title">Consumables</div>
                                                    {taskMaterials[task.id]?.length > 0 ? (
                                                        <div className="mb-3">
                                                            {taskMaterials[task.id].map(m => (
                                                                <div key={m.id} className="flex justify-between items-center mb-1 text-xs">
                                                                    <span>
                                                                        {m.quantityRequired} {m.inventoryItem.unit} {m.inventoryItem.name} 
                                                                        <span className="text-muted ml-1">(${getMaterialCost(m).toFixed(2)})</span>
                                                                    </span>
                                                                    <span 
                                                                        onClick={() => handleRemoveMaterial(task.id, m.id)} 
                                                                        className="text-danger cursor-pointer font-bold px-1"
                                                                    >
                                                                        ×
                                                                    </span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    ) : (
                                                        <p className="text-xs text-muted italic mb-2">No materials allocated.</p>
                                                    )}
                                                    
                                                    <div className="flex gap-1 mt-2">
                                                        <select 
                                                            className="text-xs p-1 flex-1" 
                                                            value={newMaterial.itemId} 
                                                            onChange={e => setNewMaterial({ ...newMaterial, itemId: e.target.value })}
                                                        >
                                                            <option value="">Select...</option>
                                                            {inventory.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                                                        </select>
                                                        <input 
                                                            type="number" 
                                                            className="text-xs p-1" 
                                                            style={{ width: '45px' }} 
                                                            value={newMaterial.qty} 
                                                            onChange={e => setNewMaterial({ ...newMaterial, qty: parseInt(e.target.value) })} 
                                                            min="1" 
                                                        />
                                                        <button onClick={() => handleAddMaterial(task.id)} className="btn-primary btn-xs">+</button>
                                                    </div>
                                                </div>
                                            )}

                                            <div className="flex gap-1 mt-3">
                                                {status !== 'TODO' && <button onClick={() => handleUpdateStatus(task, 'TODO')} className="btn-ghost btn-xs text-xs">↩ Todo</button>}
                                                {status !== 'IN_PROGRESS' && <button onClick={() => handleUpdateStatus(task, 'IN_PROGRESS')} className="btn-secondary btn-xs text-xs">In Prog</button>}
                                                {status !== 'DONE' && <button onClick={() => handleUpdateStatus(task, 'DONE')} className="btn-success btn-xs text-xs">Done ➡</button>}
                                            </div>
                                        </div>
                                    ))}
                                    {tasks.filter(t => t.status === status).length === 0 && (
                                        <div className="text-center p-4 text-xs text-muted border border-dashed rounded-lg">
                                            No segments in this stage
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="card">
                    <header className="page-header mb-3">
                        <h3 className="mb-0">Resource Estimation Ledger</h3>
                        <p className="text-sm text-muted">Integrated projected costs based on material requirements per segment.</p>
                    </header>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Work Segment</th>
                                    <th>Allocated Item</th>
                                    <th>Quantity</th>
                                    <th>Unit Price</th>
                                    <th className="text-right">Estimated Cost</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tasks.some(t => taskMaterials[t.id]?.length > 0) ? tasks.map(task => {
                                    const mats = taskMaterials[task.id] || [];
                                    if (mats.length === 0) return null;
                                    return mats.map(m => {
                                        const unitCost = inventoryMap[m.inventoryItem.id]?.costPerUnit || 0;
                                        return (
                                            <tr key={m.id}>
                                                <td className="font-medium">{task.name}</td>
                                                <td>{m.inventoryItem.name}</td>
                                                <td>{m.quantityRequired} {m.inventoryItem.unit}</td>
                                                <td>${unitCost.toFixed(2)}</td>
                                                <td className="text-right font-semibold">
                                                    ${(unitCost * m.quantityRequired).toFixed(2)}
                                                </td>
                                            </tr>
                                        );
                                    });
                                }) : (
                                    <tr>
                                        <td colSpan="5" className="text-center p-4 text-muted italic">
                                            No materials allocated to tasks for estimation calculation.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                            <tfoot>
                                <tr className="bg-surface-alt font-bold">
                                    <td colSpan="4" className="p-3 text-lg">Total Operational Estimate</td>
                                    <td className="p-3 text-right text-lg text-success">
                                        ${calculateTotalEstimation().toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                    
                    <div className="mt-4 p-3 bg-info-bg text-info-text text-xs rounded-lg">
                        ℹ️ Note: This estimate covers materials only. Labor and equipment overhead are calculated separately at project closure.
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectDetails;
