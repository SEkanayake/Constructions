import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../services/api';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        try {
            const res = await getProjects();
            setProjects(res.data);
        } catch (error) {
            console.error("Failed to load projects", error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusClass = (status) => {
        switch (status) {
            case 'IN_PROGRESS': return 'badge-info';
            case 'APPROVED': return 'badge-success';
            case 'COMPLETED': return 'badge-success';
            case 'PLANNED': return 'badge-warning';
            default: return 'badge-neutral';
        }
    };

    return (
        <div className="container mt-4">
            <header className="page-header">
                <div>
                    <h2 className="mb-1">Project Portfolio</h2>
                    <p className="text-muted">Manage active construction pipelines and work segments.</p>
                </div>
                <Link to="/admin/projects/new">
                    <button className="btn-primary">
                        <span>+</span> New Construction Project
                    </button>
                </Link>
            </header>

            {loading ? (
                <div className="text-center p-4">
                    <p className="text-muted">Fetching project lifecycle data...</p>
                </div>
            ) : projects.length === 0 ? (
                <div className="card text-center p-4">
                    <p className="text-muted">No active projects found. Start by approving a customer request.</p>
                </div>
            ) : (
                <div className="project-grid">
                    {projects.map(project => (
                        <Link to={`/admin/projects/${project.id}`} key={project.id} className="card card-interactive flex flex-col">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="mb-0 pr-2">{project.name}</h3>
                                <span className={`status-badge ${getStatusClass(project.status)}`}>
                                    {project.status.replace('_', ' ')}
                                </span>
                            </div>
                            
                            <p className="text-muted text-sm flex-1 mb-3 card-description">
                                {project.description || 'No detailed description provided for this operational project.'}
                            </p>
                            
                            <div className="mt-auto pt-3 border-top flex justify-between items-center text-xs">
                                <div className="text-secondary">
                                    <span className="font-semibold">Budget:</span> ${project.budget?.toLocaleString()}
                                </div>
                                <div className="text-muted">
                                    <span className="font-semibold">Start:</span> {project.startDate || 'TBD'}
                                </div>
                            </div>
                            
                            <div className="mt-2 text-primary font-semibold text-xs text-right">
                                Manage Work Breakdown ➡
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {/* Analytical Summary Area */}
            {!loading && projects.length > 0 && (
                <div className="mt-4 flex gap-4 flex-wrap">
                    <div className="card flex-1 py-3 px-4 flex items-center justify-between" style={{ borderLeft: '4px solid var(--color-info)' }}>
                        <span className="text-sm font-medium">In Progress</span>
                        <span className="text-xl font-bold">{projects.filter(p => p.status === 'IN_PROGRESS').length}</span>
                    </div>
                    <div className="card flex-1 py-3 px-4 flex items-center justify-between" style={{ borderLeft: '4px solid var(--color-warning)' }}>
                        <span className="text-sm font-medium">Planning</span>
                        <span className="text-xl font-bold">{projects.filter(p => p.status === 'PLANNED' || p.status === 'DRAFT').length}</span>
                    </div>
                    <div className="card flex-1 py-3 px-4 flex items-center justify-between" style={{ borderLeft: '4px solid var(--color-success)' }}>
                        <span className="text-sm font-medium">Completed</span>
                        <span className="text-xl font-bold">{projects.filter(p => p.status === 'COMPLETED').length}</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Projects;
