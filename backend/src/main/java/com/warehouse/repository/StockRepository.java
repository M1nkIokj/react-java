package com.warehouse.repository;

import com.warehouse.model.Stock;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface StockRepository extends JpaRepository<Stock, UUID> {
    Optional<Stock> findBySku(String sku);
    boolean existsBySku(String sku);
    List<Stock> findByCategory(String category);
    List<Stock> findByNameContainingIgnoreCase(String name);

    @Query("SELECT s FROM Stock s WHERE s.quantity <= s.minStock")
    List<Stock> findLowStockItems();
}
