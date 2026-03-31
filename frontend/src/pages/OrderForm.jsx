import { useState } from 'react';
import { createOrder } from '../services/api';

const OrderForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [description, setDescription] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const orderData = { 
            name, 
            email, 
            phone, 
            address, 
            description, 
            status: 'PENDING' 
        };

        try {
            await createOrder(orderData);
            setSubmitted(true);
            setError('');
        } catch (err) {
            setError('Submission failed. Please check your connection to our enterprise server.');
        }
    };

    if (submitted) {
        return (
            <div className="container flex justify-center items-center" style={{ minHeight: '60vh' }}>
                <div className="card text-center" style={{ maxWidth: '500px' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>✅</div>
                    <h2>Request Successfully Logged</h2>
                    <p className="text-muted mb-4">
                        Thank you for reaching out to Seako Engineering. Your construction request has been registered 
                        in our Phase 1 engagement system. A project manager will review the specs and contact you shortly.
                    </p>
                    <button onClick={() => setSubmitted(false)} className="btn-primary">
                        Submit Another Request
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4" style={{ maxWidth: '800px' }}>
            <header className="page-header">
                <div>
                    <h2 className="mb-1">Request Operational Service</h2>
                    <p className="text-muted">Initiate a feasibility study for your pipeline construction project.</p>
                </div>
            </header>

            <div className="card">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {error && <div className="alert alert-error">{error}</div>}

                    <div className="form-group">
                        <label>Business / Individual Name</label>
                        <input 
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            required 
                            placeholder="Full name of requester" 
                        />
                    </div>

                    <div className="form-row form-row-2">
                        <div className="form-group">
                            <label>Stakeholder Email</label>
                            <input 
                                type="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                required 
                                placeholder="client@example.com"
                            />
                        </div>
                        <div className="form-group">
                            <label>Direct Contact Phone</label>
                            <input 
                                type="tel" 
                                value={phone} 
                                onChange={(e) => setPhone(e.target.value)} 
                                required 
                                placeholder="+94 XX XXX XXXX"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Proposed Construction Site Address</label>
                        <textarea 
                            value={address} 
                            onChange={(e) => setAddress(e.target.value)} 
                            required 
                            rows="2" 
                            placeholder="Complete physical location coordinates or address..."
                        />
                    </div>

                    <div className="form-group">
                        <label>Functional Specification & Project Scope</label>
                        <textarea 
                            value={description} 
                            onChange={(e) => setDescription(e.target.value)} 
                            required 
                            rows="5" 
                            placeholder="Please describe the pipeline type, estimated length, and any specific engineering requirements..."
                        />
                    </div>

                    <div className="mt-2 flex justify-end">
                        <button type="submit" style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}>
                            Submit Enterprise Request ➡
                        </button>
                    </div>
                </form>
            </div>

            <div className="mt-4 p-3 bg-surface-alt text-xs text-muted rounded-lg border">
                <p>
                    ⚠️ <strong>Notice:</strong> All submissions are logged in our central operational platform. 
                    Phase 2 project planning will only begin after the feasibility study is approved by an administrator.
                </p>
            </div>
        </div>
    );
};

export default OrderForm;
