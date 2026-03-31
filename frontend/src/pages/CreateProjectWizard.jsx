import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProject } from '../services/api';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet marker icon
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const LocationPicker = ({ position, setPosition }) => {
    useMapEvents({
        click(e) {
            setPosition([e.latlng.lat, e.latlng.lng]);
        },
    });

    return position ? <Marker position={position} /> : null;
};

const CreateProjectWizard = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);

    // Form Data
    const [formData, setFormData] = useState({
        name: '',
        requirement: '',
        description: '',
        status: 'DRAFT',
        startDate: '',
        endDate: '',
        customerName: '',
        customerContact: '',
        customerEmail: '',
        siteAddress: '',
        latitude: 6.9271, // Colombo default
        longitude: 79.8612,
        budget: 0
    });

    const [location, setLocation] = useState([6.9271, 79.8612]);

    const handleNext = () => setStep(step + 1);
    const handleBack = () => setStep(step - 1);

    const handleSubmit = async () => {
        const projectPayload = {
            ...formData,
            latitude: location[0],
            longitude: location[1]
        };

        try {
            await createProject(projectPayload);
            navigate('/admin/projects');
        } catch (error) {
            console.error("Failed to create project", error);
            alert("Error creating project. Check inputs.");
        }
    };

    return (
        <div className="container mt-4" style={{ maxWidth: '900px' }}>
            <header className="page-header">
                <div>
                    <h2 className="mb-0">Project Initiation Wizard</h2>
                    <p className="text-muted">Transforming a client request into an operational construction project.</p>
                </div>
                <div className="text-secondary font-semibold text-sm">Step {step} of 3</div>
            </header>

            {/* Steps Indicator */}
            <div className="wizard-steps">
                <div className={`wizard-step ${step === 1 ? 'active' : ''}`}>1. Engineering Specs</div>
                <div className={`wizard-step ${step === 2 ? 'active' : ''}`}>2. Customer & Logistics</div>
                <div className={`wizard-step ${step === 3 ? 'active' : ''}`}>3. Final Review</div>
            </div>

            <div className="card">
                {step === 1 && (
                    <div className="flex flex-col gap-4">
                        <h3>Operational Information</h3>
                        <div className="form-group">
                            <label>Project Name <span className="text-danger">*</span></label>
                            <input value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required placeholder="e.g. Lotus Tower Water Line Extension" />
                        </div>

                        <div className="form-group">
                            <label>Functional Requirement Summary</label>
                            <input value={formData.requirement} onChange={e => setFormData({ ...formData, requirement: e.target.value })} placeholder="Brief overview of technical requirements" />
                        </div>

                        <div className="form-group">
                            <label>Detailed Scope of Work</label>
                            <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} rows="4" placeholder="Describe segments, material types, and engineering constraints..." />
                        </div>

                        <div className="form-row form-row-2">
                            <div className="form-group">
                                <label>Target Start Date</label>
                                <input type="date" value={formData.startDate} onChange={e => setFormData({ ...formData, startDate: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label>Initial Authorization Status</label>
                                <select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                                    <option value="DRAFT">Draft Plan</option>
                                    <option value="PLANNED">Strategically Planned</option>
                                    <option value="APPROVED">Fully Approved</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex justify-end mt-2">
                            <button onClick={handleNext} className="btn-primary">Proceed to Logistics ➡</button>
                        </div>
                    </div>
                )}

                {step === 2 && (
                    <div className="flex flex-col gap-4">
                        <h3>Customer & Geographical Logistics</h3>
                        <div className="form-row form-row-2">
                            <div className="form-group">
                                <label>Customer / Enterprise Name</label>
                                <input value={formData.customerName} onChange={e => setFormData({ ...formData, customerName: e.target.value })} placeholder="Entity name" />
                            </div>
                            <div className="form-group">
                                <label>Direct Contact Liaison</label>
                                <input value={formData.customerContact} onChange={e => setFormData({ ...formData, customerContact: e.target.value })} placeholder="Phone or Hotline" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Stakeholder Email</label>
                            <input type="email" value={formData.customerEmail} onChange={e => setFormData({ ...formData, customerEmail: e.target.value })} placeholder="client@example.com" />
                        </div>

                        <div className="form-group">
                            <label>Site Physical Address</label>
                            <textarea value={formData.siteAddress} onChange={e => setFormData({ ...formData, siteAddress: e.target.value })} rows="2" placeholder="Full street address of construction site..." />
                        </div>

                        <div className="form-group">
                            <label>Geospatial Pin (Project Center)</label>
                            <div className="map-container">
                                <MapContainer center={location} zoom={13} style={{ height: '100%', width: '100%' }}>
                                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap contributors" />
                                    <LocationPicker position={location} setPosition={setLocation} />
                                </MapContainer>
                            </div>
                            <p className="text-xs text-muted mt-2 px-1">
                                Coordinates: <span className="font-semibold">{location[0].toFixed(5)}, {location[1].toFixed(5)}</span>
                            </p>
                        </div>

                        <div className="flex justify-between mt-2">
                            <button onClick={handleBack} className="btn-secondary">⬅ Back to Specs</button>
                            <button onClick={handleNext} className="btn-primary">Final Review ➡</button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="flex flex-col gap-4">
                        <h3>Project Authorization Review</h3>
                        <div className="alert bg-surface-alt p-3 border">
                            <p className="text-sm">Please verify all operational and financial parameters before initializing this project in the enterprise ledger.</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md-grid-cols-2 gap-4 text-sm mt-2">
                            <div className="border-bottom pb-2">
                                <div className="text-muted text-xs uppercase font-bold mb-1">Project Identifier</div>
                                <div className="font-semibold text-lg">{formData.name}</div>
                            </div>
                            <div className="border-bottom pb-2">
                                <div className="text-muted text-xs uppercase font-bold mb-1">Authorization</div>
                                <span className="status-badge badge-info">{formData.status}</span>
                            </div>
                            <div className="border-bottom pb-2">
                                <div className="text-muted text-xs uppercase font-bold mb-1">Client Contact</div>
                                <div className="font-medium">{formData.customerName || 'N/A'} ({formData.customerContact || 'N/A'})</div>
                            </div>
                            <div className="border-bottom pb-2">
                                <div className="text-muted text-xs uppercase font-bold mb-1">Geospatial Site</div>
                                <div className="font-medium">{formData.siteAddress || 'No address provided'}</div>
                            </div>
                        </div>

                        <div className="flex justify-between mt-4">
                            <button onClick={handleBack} className="btn-secondary">⬅ Back to Logistics</button>
                            <button onClick={handleSubmit} className="btn-success">
                                🏗️ Initialize Construction Project
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CreateProjectWizard;
