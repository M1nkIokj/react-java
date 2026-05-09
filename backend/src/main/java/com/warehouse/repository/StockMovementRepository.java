package com.warehouse.repository;

import com.warehouse.model.StockMovement;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface StockMovementRepository extends JpaRepository<StockMovement, UUID> {
    List<StockMovement> findByStockIdOrderByCreatedAtDesc(UUID stockId);
    long countByCreatedAtAfter(LocalDateTime after);
}
