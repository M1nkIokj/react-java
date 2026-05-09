package com.warehouse.controller;

import com.warehouse.dto.StockAdjustmentRequest;
import com.warehouse.dto.StockRequest;
import com.warehouse.dto.StockResponse;
import com.warehouse.service.StockService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/stocks")
public class StockController {

    private final StockService stockService;

    public StockController(StockService stockService) {
        this.stockService = stockService;
    }

    @GetMapping
    public ResponseEntity<List<StockResponse>> getAllStocks(@RequestParam(required = false) String search) {
        if (search != null && !search.isBlank()) {
            return ResponseEntity.ok(stockService.searchByName(search));
        }
        return ResponseEntity.ok(stockService.getAllStocks());
    }

    @GetMapping("/{id}")
    public ResponseEntity<StockResponse> getStockById(@PathVariable UUID id) {
        return ResponseEntity.ok(stockService.getStockById(id));
    }

    @GetMapping("/low-stock")
    public ResponseEntity<List<StockResponse>> getLowStockItems() {
        return ResponseEntity.ok(stockService.getLowStockItems());
    }

    @PostMapping
    public ResponseEntity<StockResponse> createStock(@Valid @RequestBody StockRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(stockService.createStock(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<StockResponse> updateStock(@PathVariable UUID id, @Valid @RequestBody StockRequest request) {
        return ResponseEntity.ok(stockService.updateStock(id, request));
    }

    @PostMapping("/{id}/adjust")
    public ResponseEntity<StockResponse> adjustStock(@PathVariable UUID id,
                                                      @Valid @RequestBody StockAdjustmentRequest request,
                                                      Authentication auth) {
        return ResponseEntity.ok(stockService.adjustStock(id, request, auth.getName()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStock(@PathVariable UUID id) {
        stockService.deleteStock(id);
        return ResponseEntity.noContent().build();
    }
}
