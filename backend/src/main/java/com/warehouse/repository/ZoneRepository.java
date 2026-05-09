package com.warehouse.repository;

import com.warehouse.model.Zone;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.UUID;

public interface ZoneRepository extends JpaRepository<Zone, UUID> {
    boolean existsByNameIgnoreCase(String name);
    boolean existsByNameIgnoreCaseAndIdNot(String name, UUID id);
}
