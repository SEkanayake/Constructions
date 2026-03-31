package com.construction.system.controller;

import com.construction.system.model.Project;
import com.construction.system.model.ProjectTask;
import com.construction.system.repository.ProjectRepository;
import com.construction.system.model.ProjectTask;
import com.construction.system.model.TaskMaterial;
import com.construction.system.model.InventoryItem;
import com.construction.system.repository.ProjectRepository;
import com.construction.system.repository.ProjectTaskRepository;
import com.construction.system.repository.TaskMaterialRepository;
import com.construction.system.repository.InventoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "http://localhost:5173")
public class ProjectController {

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private ProjectTaskRepository projectTaskRepository;

    @Autowired
    private TaskMaterialRepository taskMaterialRepository;

    @Autowired
    private InventoryRepository inventoryRepository;

    @Autowired
    private com.construction.system.service.InventoryTransactionService inventoryTransactionService;

    // --- Projects ---

    @GetMapping
    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    @GetMapping("/{id}")
    public Project getProject(@PathVariable Long id) {
        return projectRepository.findById(id).orElseThrow(() -> new RuntimeException("Project not found"));
    }

    @PostMapping
    public Project createProject(@RequestBody Project project) {
        if (project.getStartDate() == null) project.setStartDate(LocalDate.now());
        if (project.getStatus() == null) project.setStatus(Project.ProjectStatus.PLANNED);
        return projectRepository.save(project);
    }

    @PutMapping("/{id}")
    public Project updateProject(@PathVariable Long id, @RequestBody Project details) {
        Project project = projectRepository.findById(id).orElseThrow();
        project.setName(details.getName());
        project.setDescription(details.getDescription());
        project.setStatus(details.getStatus());
        project.setEndDate(details.getEndDate());
        project.setBudget(details.getBudget());
        return projectRepository.save(project);
    }

    // --- Tasks ---

    @GetMapping("/{projectId}/tasks")
    public List<ProjectTask> getTasks(@PathVariable Long projectId) {
        return projectTaskRepository.findByProjectId(projectId);
    }

    @PostMapping("/{projectId}/tasks")
    public ProjectTask createTask(@PathVariable Long projectId, @RequestBody ProjectTask task) {
        Project project = projectRepository.findById(projectId).orElseThrow();
        task.setProject(project);
        if (task.getStatus() == null) task.setStatus(ProjectTask.TaskStatus.TODO);
        return projectTaskRepository.save(task);
    }
    
    @PutMapping("/tasks/{taskId}")
    public ProjectTask updateTask(@PathVariable Long taskId, @RequestBody ProjectTask details) {
        ProjectTask task = projectTaskRepository.findById(taskId).orElseThrow();
        task.setName(details.getName());
        task.setDescription(details.getDescription());
        task.setStatus(details.getStatus());
        return projectTaskRepository.save(task);
    }
    
    @DeleteMapping("/tasks/{taskId}")
    public void deleteTask(@PathVariable Long taskId) {
        projectTaskRepository.deleteById(taskId);
    }
    
    @Autowired
    private com.construction.system.repository.ProjectEstimationRepository projectEstimationRepository;

    // --- Task Materials (Stock Integration) ---

    @GetMapping("/tasks/{taskId}/materials")
    public List<TaskMaterial> getTaskMaterials(@PathVariable Long taskId) {
        return taskMaterialRepository.findByTaskId(taskId);
    }

    @PostMapping("/tasks/{taskId}/materials")
    public TaskMaterial addTaskMaterial(@PathVariable Long taskId, @RequestBody TaskMaterial material) {
        ProjectTask task = projectTaskRepository.findById(taskId).orElseThrow();
        InventoryItem item = inventoryRepository.findById(material.getInventoryItem().getId())
                .orElseThrow(() -> new RuntimeException("Item not found"));
        
        // Stock Validation & Deduction
        int allocated = item.getAllocatedQuantity() != null ? item.getAllocatedQuantity() : 0;
        if (item.getCategory() == InventoryItem.ItemCategory.ASSET || item.getCategory() == InventoryItem.ItemCategory.TOOL || item.getCategory() == InventoryItem.ItemCategory.SAFETY_EQUIPMENT) {
            if ((item.getQuantity() - allocated) < material.getQuantityRequired()) {
                throw new RuntimeException("Insufficient Available Stock. In Stock: " + item.getQuantity() + " (Allocated: " + allocated + ")");
            }
        } else {
            if (item.getQuantity() < material.getQuantityRequired()) {
                throw new RuntimeException("Insufficient Stock. Available: " + item.getQuantity());
            }
        }
        
        // Execute business logic via Transaction Service
        inventoryTransactionService.logAllocation(item, task, material.getQuantityRequired(), null);

        material.setTask(task);
        material.setInventoryItem(item); // Link updated item
        material.setAllocationStartDate(java.time.LocalDateTime.now());
        
        return taskMaterialRepository.save(material);
    }

    @DeleteMapping("/materials/{id}")
    public void removeTaskMaterial(@PathVariable Long id) {
        // Optional: Restock items when removed from task?
        // For strict audit, maybe not, but for this MVP, let's restore stock to be kind.
        TaskMaterial material = taskMaterialRepository.findById(id).orElseThrow();
        InventoryItem item = material.getInventoryItem();
        
        // Execute return logic
        inventoryTransactionService.logReturn(item, material.getTask(), material.getQuantityRequired());
        
        // Note: For full auditability, we might keep the TaskMaterial and mark an end date, 
        // but since we log InventoryTransactions, deleting here is structurally okay for simpler UI logic.
        taskMaterialRepository.deleteById(id);
    }

    // --- Estimations ---
    
    @GetMapping("/{projectId}/estimation")
    public com.construction.system.model.ProjectEstimation getEstimation(@PathVariable Long projectId) {
        return projectEstimationRepository.findByProjectId(projectId).orElse(new com.construction.system.model.ProjectEstimation());
    }

    @PostMapping("/{projectId}/estimation")
    public com.construction.system.model.ProjectEstimation saveEstimation(@PathVariable Long projectId, @RequestBody com.construction.system.model.ProjectEstimation estimation) {
        Project project = projectRepository.findById(projectId).orElseThrow();
        com.construction.system.model.ProjectEstimation existing = projectEstimationRepository.findByProjectId(projectId).orElse(new com.construction.system.model.ProjectEstimation());
        
        existing.setProject(project);
        existing.setLaborCost(estimation.getLaborCost());
        existing.setEquipmentCost(estimation.getEquipmentCost());
        existing.setTransportCost(estimation.getTransportCost());
        existing.setMiscellaneousCost(estimation.getMiscellaneousCost());
        existing.setTaxRate(estimation.getTaxRate());
        existing.setMaterialCost(estimation.getMaterialCost()); // Usually frontend sends calc total, or we calc here.
        
        return projectEstimationRepository.save(existing);
    }
}
