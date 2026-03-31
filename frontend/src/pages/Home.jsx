import { Link } from 'react-router-dom';

const Home = () => {
    const role = localStorage.getItem('userRole');

    const services = [
        {
            icon: '🏗️',
            title: 'Professional Installation',
            desc: 'Precision laying of water and gas pipelines using disciplined welding and finishing.'
        },
        {
            icon: '🔍',
            title: 'Inspection & Testing',
            desc: 'Pressure testing, documentation, and quality checks for leak-proof verification.'
        },
        {
            icon: '🏭',
            title: 'Industrial Solutions',
            desc: 'High-capacity piping for factories, mining complexes, and municipal networks.'
        }
    ];

    const lifecycleSteps = [
        {
            label: 'Request Inspection',
            desc: 'Tell us your project requirements.'
        },
        {
            label: 'Manage Inventory',
            desc: 'Materials and logistics coordinated.'
        },
        {
            label: 'Quality Verification',
            desc: 'Testing, documentation, and sign-off.'
        }
    ];

    const welcomeTimeline = [
        {
            icon: '🧪',
            label: 'Inspection',
            desc: 'Site review and scope confirmation.'
        },
        {
            icon: '🗺️',
            label: 'Planning',
            desc: 'Logistics, schedule, and execution plan.'
        },
        {
            icon: '✅',
            label: 'Testing',
            desc: 'Pressure tests and final verification.'
        }
    ];

    const testimonials = [
        {
            quote: 'Professional installation and clear reporting. Everything was completed on schedule.',
            name: 'Happy Client A',
            role: 'Operations Lead'
        },
        {
            quote: 'Thorough testing and documentation. The team communicated well and handled site constraints.',
            name: 'Happy Client B',
            role: 'Facilities Manager'
        }
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <header className="hero">
                <div className="hero-inner">
                    <div className="home-hero-card">
                        <div className="home-hero-grid">
                            <div className="home-hero-copy">
                                <div className="home-hero-brand">Seako Engineering</div>
                                <h1>Master Pipeline Construction</h1>
                                <p>
                                    Enterprise-grade solutions for industrial, municipal, and residential water distribution.
                                    From site inspection to final quality verification.
                                </p>

                                <div className="home-hero-actions">
                                    <Link to="/order">
                                        <button className="btn-accent home-btn-lg">Request Pipe Service</button>
                                    </Link>
                                    {!role && (
                                        <Link to="/admin">
                                            <button className="btn-secondary home-btn-lg">Admin Login</button>
                                        </Link>
                                    )}
                                </div>

                                <div className="home-mini-stats" aria-label="Key highlights">
                                    <div className="home-mini-stat">
                                        <div className="home-mini-value">500+</div>
                                        <div className="home-mini-label">Projects Delivered</div>
                                    </div>
                                    <div className="home-mini-stat">
                                        <div className="home-mini-value">ISO</div>
                                        <div className="home-mini-label">Certified Workflows</div>
                                    </div>
                                    <div className="home-mini-stat">
                                        <div className="home-mini-value">24/7</div>
                                        <div className="home-mini-label">Monitoring Focus</div>
                                    </div>
                                </div>
                            </div>

                            <div className="home-hero-visual" aria-hidden="true">
                                <div className="home-hero-visual-bg" />
                                <div className="home-hero-visual-chip">Quality Verified</div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Services */}
            <section className="container home-section">
                <div className="home-section-header text-center">
                    <h2 className="text-xl">Our Expertise Services</h2>
                    <p className="text-muted" style={{ maxWidth: '760px', margin: '0 auto' }}>
                        Reliable pipeline construction with disciplined installation, inspection, and verification.
                    </p>
                </div>

                <div className="home-services-grid">
                    {services.map((s) => (
                        <div className="home-service-card" key={s.title}>
                            <div className="home-service-icon" aria-hidden="true">
                                {s.icon}
                            </div>
                            <h3 className="home-service-title">{s.title}</h3>
                            <p className="text-muted">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Managed Project Lifecycle */}
            <section className="container home-section">
                <div className="home-lifecycle-card">
                    <div className="home-lifecycle-header">
                        <h2 className="home-section-heading">Managed Project Lifecycle</h2>
                        <p className="text-secondary" style={{ maxWidth: 720, margin: '0 auto' }}>
                            Clear milestones, material coordination, disciplined installation, and documented quality verification.
                        </p>
                    </div>

                    <div className="home-lifecycle-pills" aria-label="Lifecycle phases">
                        {lifecycleSteps.map((s, idx) => (
                            <div className="home-lifecycle-pill" key={s.label}>
                                <div className="home-lifecycle-pill-index">{idx + 1}</div>
                                <div className="home-lifecycle-pill-label">{s.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="home-lifecycle-steps">
                        {lifecycleSteps.map((s) => (
                            <div className="home-lifecycle-step" key={s.label}>
                                <div className="home-lifecycle-step-icon" aria-hidden="true">
                                    {s.label.includes('Request') ? '📝' : s.label.includes('Inventory') ? '📦' : '🏁'}
                                </div>
                                <div className="home-lifecycle-step-title">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Inspection CTA */}
            <section className="container home-section">
                <div className="home-inspection-card">
                    <div className="home-inspection-text">
                        <div className="home-inspection-heading">Need pipeline inspection today?</div>
                        <div className="home-inspection-sub">Submit your request and we will coordinate the next steps.</div>
                    </div>

                    <div className="home-inspection-action">
                        <Link to="/order">
                            <button className="btn-accent home-btn-lg">Request Pipe Service</button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Welcome + timeline */}
            <section className="container home-section">
                <div className="home-welcome-card">
                    <div className="home-welcome-top">
                        <div>
                            <h2 className="home-section-heading home-welcome-title">Welcome to Seako Engineering</h2>
                            <p className="text-muted" style={{ maxWidth: 680 }}>
                                A clean, structured process designed for industrial precision and municipal reliability.
                            </p>
                        </div>

                        <div className="home-welcome-stats" aria-label="Welcome stats">
                            <div className="home-welcome-stat">
                                <div className="home-welcome-stat-value">15+</div>
                                <div className="home-welcome-stat-label">Years Experience</div>
                            </div>
                            <div className="home-welcome-stat">
                                <div className="home-welcome-stat-value">6</div>
                                <div className="home-welcome-stat-label">Quality Programs</div>
                            </div>
                        </div>
                    </div>

                    <div className="home-welcome-timeline" aria-label="Inspection planning testing timeline">
                        {welcomeTimeline.map((t, idx) => (
                            <div className="home-timeline-item" key={t.label}>
                                <div className="home-timeline-badge" aria-hidden="true">
                                    {t.icon}
                                </div>
                                <div className="home-timeline-label">{t.label}</div>
                                <div className="home-timeline-desc">{t.desc}</div>
                                {idx !== welcomeTimeline.length - 1 && (
                                    <div className="home-timeline-arrow" aria-hidden="true">
                                        →
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="home-welcome-actions">
                        <Link to="/order">
                            <button className="btn-accent home-btn-lg">Request Inspection</button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="container home-section">
                <div className="home-section-header text-center">
                    <h2 className="text-xl">Client Testimonials</h2>
                    <p className="text-muted" style={{ maxWidth: '760px', margin: '0 auto' }}>
                        Feedback from teams who needed clear communication and verification you can rely on.
                    </p>
                </div>

                <div className="home-testimonial-grid">
                    {testimonials.map((t) => (
                        <div className="home-testimonial-card" key={t.name}>
                            <div className="home-testimonial-quote">“{t.quote}”</div>
                            <div className="home-testimonial-author">
                                <div className="home-avatar" aria-hidden="true">
                                    {t.name.split(' ')[0][0]}
                                </div>
                                <div>
                                    <div className="home-testimonial-name">{t.name}</div>
                                    <div className="home-testimonial-role">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Final CTA */}
            <section className="container">
                <div className="blue-banner home-cta">
                    <div className="home-cta-inner">
                        <div>
                            <h2>Ready to start your pipeline project?</h2>
                            <p>
                                Submit your request and we will coordinate the next steps—from planning to quality verification.
                            </p>
                        </div>
                        <div className="home-cta-actions">
                            <Link to="/order">
                                <button className="btn-accent">Request Pipe Service</button>
                            </Link>
                            {!role && (
                                <Link to="/admin">
                                    <button className="btn-ghost" style={{ borderColor: 'rgba(255,255,255,0.55)', color: '#fff' }}>
                                        Admin Login
                                    </button>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
