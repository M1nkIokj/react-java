package com.warehouse.service;

import com.warehouse.dto.StockAdjustmentRequest;
import com.warehouse.dto.StockRequest;
import com.warehouse.dto.StockResponse;
import com.warehouse.model.MovementType;
import com.warehouse.model.Stock;
import com.warehouse.model.Supplier;
import com.warehouse.repository.StockRepository;
import com.warehouse.repository.SupplierRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class StockService {

    private final StockRepository stockRepository;
    private final SupplierRepository supplierRepository;
    private final StockMovementService movementService;

    public StockService(StockRepository stockRepository,
                        SupplierRepository supplierRepository,
                        StockMovementService movementService) {
        this.stockRepository = stockRepository;
        this.supplierRepository = supplierRepository;
        this.movementService = movementService;
    }

    public List<StockResponse> getAllStocks() {
        return stockRepository.findAll().stream().map(this::toResponse).toList();
    }

    public StockResponse getStockById(UUID id) {
        return toResponse(findOrThrow(id));
    }

    public StockResponse createStock(StockRequest request) {
        if (stockRepository.existsBySku(request.getSku())) {
            throw new IllegalArgumentException("SKU already exists: " + request.getSku());
        }

        Stock stock = Stock.builder()
                .name(request.getName())
                .sku(request.getSku())
                .quantity(request.getQuantity())
                .category(request.getCategory())
                .location(request.getLocation())
                .supplier(resolveSupplier(request.getSupplierId()))
                .price(request.getPrice())
                .unitCost(request.getUnitCost())
                .minStock(request.getMinStock() != null ? request.getMinStock() : 0)
                .maxStock(request.getMaxStock())
                .build();

        return toResponse(stockRepository.save(stock));
    }

    public StockResponse updateStock(UUID id, StockRequest request) {
        Stock stock = findOrThrow(id);

        if (!stock.getSku().equals(request.getSku()) && stockRepository.existsBySku(request.getSku())) {
            throw new IllegalArgumentException("SKU already exists: " + request.getSku());
        }

        stock.setName(request.getName());
        stock.setSku(request.getSku());
        stock.setQuantity(request.getQuantity());
        stock.setCategory(request.getCategory());
        stock.setLocation(request.getLocation());
        stock.setSupplier(resolveSupplier(request.getSupplierId()));
        stock.setPrice(request.getPrice());
        stock.setUnitCost(request.getUnitCost());
        stock.setMinStock(request.getMinStock() != null ? request.getMinStock() : 0);
        stock.setMaxStock(request.getMaxStock());
        stock.setUpdatedAt(LocalDateTime.now());

        return toResponse(stockRepository.save(stock));
    }

    @Transactional
    public StockResponse adjustStock(UUID id, StockAdjustmentRequest request, String username) {
        Stock stock = findOrThrow(id);
        int newQty = stock.getQuantity() + request.getDelta();
        if (newQty < 0) {
            throw new IllegalArgumentException("Adjustment would result in negative stock");
        }
        stock.setQuantity(newQty);
        stock.setUpdatedAt(LocalDateTime.now());
        stockRepository.save(stock);

        MovementType type = request.getDelta() >= 0 ? MovementType.IN : MovementType.OUT;
        movementService.record(stock, type, Math.abs(request.getDelta()),
                request.getReason(), null, username);

        return toResponse(stock);
    }

    public void deleteStock(UUID id) {
        if (!stockRepository.existsById(id)) {
            throw new IllegalArgumentException("Stock not found: " + id);
        }
        stockRepository.deleteById(id);
    }

    public List<StockResponse> getLowStockItems() {
        return stockRepository.findLowStockItems().stream().map(this::toResponse).toList();
    }

    public List<StockResponse> searchByName(String name) {
        return stockRepository.findByNameContainingIgnoreCase(name).stream().map(this::toResponse).toList();
    }

    private Stock findOrThrow(UUID id) {
        return stockRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Stock not found: " + id));
    }

    private Supplier resolveSupplier(UUID supplierId) {
        if (supplierId == null) return null;
        return supplierRepository.findById(supplierId)
                .orElseThrow(() -> new IllegalArgumentException("Supplier not found: " + supplierId));
    }

    private StockResponse toResponse(Stock stock) {
        return StockResponse.builder()
                .id(stock.getId())
                .name(stock.getName())
                .sku(stock.getSku())
                .quantity(stock.getQuantity())
                .category(stock.getCategory())
                .location(stock.getLocation())
                .supplierId(stock.getSupplier() != null ? stock.getSupplier().getId() : null)
                .supplierName(stock.getSupplier() != null ? stock.getSupplier().getName() : null)
                .price(stock.getPrice())
                .unitCost(stock.getUnitCost())
                .minStock(stock.getMinStock())
                .maxStock(stock.getMaxStock())
                .lowStock(stock.getQuantity() <= stock.getMinStock())
                .createdAt(stock.getCreatedAt())
                .updatedAt(stock.getUpdatedAt())
                .build();
    }
}
