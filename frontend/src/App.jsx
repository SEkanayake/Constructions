import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import OrderForm from './pages/OrderForm';
import OrderList from './pages/OrderList';
import Inventory from './pages/Inventory';
import Projects from './pages/Projects';
import CreateProjectWizard from './pages/CreateProjectWizard';
import ProjectDetails from './pages/ProjectDetails';
import Finance from './pages/Finance';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Reports from './pages/Reports';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/order" element={<OrderForm />} />
              <Route path="/user/dashboard" element={
                <ProtectedRoute allowedRoles={['USER']}>
                  <div className="container mt-4">
                    <h2>User Dashboard</h2>
                    <p className="text-muted">Welcome to Seako Engineering. Please use the "Request Pipe Service" tab to place an order.</p>
                  </div>
                </ProtectedRoute>
              } />
              <Route path="/admin" element={<Login />} />
              <Route path="/admin/dashboard" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/admin/orders" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <OrderList />
                </ProtectedRoute>
              } />
              <Route path="/admin/inventory" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <Inventory />
                </ProtectedRoute>
              } />
              <Route path="/admin/reports" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <Reports />
                </ProtectedRoute>
              } />
              <Route path="/admin/projects" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <Projects />
                </ProtectedRoute>
              } />
              <Route path="/admin/projects/new" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <CreateProjectWizard />
                </ProtectedRoute>
              } />
              <Route path="/admin/projects/:id" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <ProjectDetails />
                </ProtectedRoute>
              } />
              <Route path="/admin/finance" element={
                <ProtectedRoute allowedRoles={['ADMIN']}>
                  <Finance />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <footer className="footer">
            &copy; 2024 Seako Engineering. All rights reserved.
          </footer>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
