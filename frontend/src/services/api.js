import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:9090/api',
});

// Add a request interceptor to include the auth token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = token;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Auth
export const login = (username, password) => api.post('/login', { username, password });

// Orders
export const getOrders = () => api.get('/orders');
export const createOrder = (order) => api.post('/orders', order);
export const updateOrder = (id, order) => api.put(`/orders/${id}`, order);
export const deleteOrder = (id) => api.delete(`/orders/${id}`);

// Inventory
export const getInventory = () => api.get('/inventory');
export const addInventoryItem = (item) => api.post('/inventory', item);
export const updateInventoryItem = (id, item) => api.put(`/inventory/${id}`, item);
export const deleteInventoryItem = (id) => api.delete(`/inventory/${id}`);

// Inventory Transactions
export const getInventoryTransactions = () => api.get('/inventory-transactions');
export const getProjectTransactions = (projectId) => api.get(`/inventory-transactions/project/${projectId}`);
export const getProjectMaterialCost = (projectId) => api.get(`/inventory-transactions/project/${projectId}/cost-summary`);


// Projects
export const getProjects = () => api.get('/projects');
export const getProject = (id) => api.get(`/projects/${id}`);
export const createProject = (project) => api.post('/projects', project);
export const updateProject = (id, project) => api.put(`/projects/${id}`, project);

// Tasks
export const getProjectTasks = (projectId) => api.get(`/projects/${projectId}/tasks`);
export const createProjectTask = (projectId, task) => api.post(`/projects/${projectId}/tasks`, task);
export const updateProjectTask = (taskId, task) => api.put(`/projects/tasks/${taskId}`, task);
export const deleteProjectTask = (taskId) => api.delete(`/projects/tasks/${taskId}`);

// Task Materials
export const getTaskMaterials = (taskId) => api.get(`/projects/tasks/${taskId}/materials`);
export const addTaskMaterial = (taskId, material) => api.post(`/projects/tasks/${taskId}/materials`, material);
export const removeTaskMaterial = (id) => api.delete(`/projects/materials/${id}`);

// Estimation (New)
export const getProjectEstimation = (projectId) => api.get(`/projects/${projectId}/estimation`);
export const saveProjectEstimation = (projectId, estimation) => api.post(`/projects/${projectId}/estimation`, estimation);

// Finance
export const getInvoices = () => api.get('/finance/invoices');
export const getProjectInvoices = (projectId) => api.get(`/finance/projects/${projectId}/invoices`);
export const createInvoice = (invoice) => api.post('/finance/invoices', invoice);
export const createProjectInvoice = (projectId, invoice) => api.post(`/finance/projects/${projectId}/invoices`, invoice);
export const updateInvoice = (id, invoice) => api.put(`/finance/invoices/${id}`, invoice);
export const deleteInvoice = (id) => api.delete(`/finance/invoices/${id}`);
export const updateInvoiceStatus = (id, status) => api.put(`/finance/invoices/${id}/status`, status, { headers: { "Content-Type": "text/plain" } });

export default api;
