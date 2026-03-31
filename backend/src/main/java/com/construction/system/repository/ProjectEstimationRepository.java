package com.construction.system.repository;

import com.construction.system.model.ProjectEstimation;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ProjectEstimationRepository extends JpaRepository<ProjectEstimation, Long> {
    Optional<ProjectEstimation> findByProjectId(Long projectId);
}
