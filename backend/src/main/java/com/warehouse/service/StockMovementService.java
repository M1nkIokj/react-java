package com.warehouse.service;

import com.warehouse.dto.StockMovementResponse;
import com.warehouse.model.MovementType;
import com.warehouse.model.Stock;
import com.warehouse.model.StockMovement;
import com.warehouse.repository.StockMovementRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class StockMovementService {

    private final StockMovementRepository movementRepository;

    public StockMovementService(StockMovementRepository movementRepository) {
        this.movementRepository = movementRepository;
    }

    public List<StockMovementResponse> getByStock(UUID stockId) {
        return movementRepository.findByStockIdOrderByCreatedAtDesc(stockId)
                .stream().map(this::toResponse).toList();
    }

    public void record(Stock stock, MovementType type, int quantity, String reason, String reference, String createdBy) {
        StockMovement m = new StockMovement();
        m.setStock(stock);
        m.setMovementType(type);
        m.setQuantity(quantity);
        m.setReason(reason);
        m.setReference(reference);
        m.setCreatedBy(createdBy);
        movementRepository.save(m);
    }

    private StockMovementResponse toResponse(StockMovement m) {
        return StockMovementResponse.builder()
                .id(m.getId())
                .stockId(m.getStock().getId())
                .stockName(m.getStock().getName())
                .stockSku(m.getStock().getSku())
                .movementType(m.getMovementType())
                .quantity(m.getQuantity())
                .reason(m.getReason())
                .reference(m.getReference())
                .createdBy(m.getCreatedBy())
                .createdAt(m.getCreatedAt())
                .build();
    }
}
