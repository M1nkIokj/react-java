package com.warehouse.controller;

import com.warehouse.dto.StockMovementResponse;
import com.warehouse.service.StockMovementService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/stocks")
public class StockMovementController {

    private final StockMovementService movementService;

    public StockMovementController(StockMovementService movementService) {
        this.movementService = movementService;
    }

    @GetMapping("/{stockId}/movements")
    public ResponseEntity<List<StockMovementResponse>> getMovements(@PathVariable UUID stockId) {
        return ResponseEntity.ok(movementService.getByStock(stockId));
    }
}
