package com.warehouse.service;

import com.warehouse.dto.*;
import com.warehouse.model.*;
import com.warehouse.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
public class PurchaseOrderService {

    private final PurchaseOrderRepository poRepository;
    private final StockRepository stockRepository;
    private final SupplierRepository supplierRepository;
    private final StockMovementService movementService;

    public PurchaseOrderService(PurchaseOrderRepository poRepository,
                                StockRepository stockRepository,
                                SupplierRepository supplierRepository,
                                StockMovementService movementService) {
        this.poRepository = poRepository;
        this.stockRepository = stockRepository;
        this.supplierRepository = supplierRepository;
        this.movementService = movementService;
    }

    public List<PurchaseOrderResponse> getAll() {
        return poRepository.findAllByOrderByCreatedAtDesc().stream().map(this::toResponse).toList();
    }

    public PurchaseOrderResponse getById(UUID id) {
        return toResponse(findOrThrow(id));
    }

    @Transactional
    public PurchaseOrderResponse create(PurchaseOrderRequest req) {
        PurchaseOrder po = new PurchaseOrder();
        if (req.getSupplierId() != null) {
            po.setSupplier(supplierRepository.findById(req.getSupplierId())
                    .orElseThrow(() -> new IllegalArgumentException("Supplier not found")));
        }
        po.setNotes(req.getNotes());

        for (PurchaseOrderItemRequest itemReq : req.getItems()) {
            Stock stock = stockRepository.findById(itemReq.getStockId())
                    .orElseThrow(() -> new IllegalArgumentException("Stock not found: " + itemReq.getStockId()));
            PurchaseOrderItem item = new PurchaseOrderItem();
            item.setPurchaseOrder(po);
            item.setStock(stock);
            item.setOrderedQuantity(itemReq.getQuantity());
            item.setUnitCost(itemReq.getUnitCost());
            po.getItems().add(item);
        }

        return toResponse(poRepository.save(po));
    }

    @Transactional
    public PurchaseOrderResponse update(UUID id, PurchaseOrderRequest req) {
        PurchaseOrder po = findOrThrow(id);
        if (po.getStatus() != PurchaseOrderStatus.DRAFT) {
            throw new IllegalArgumentException("Only DRAFT orders can be edited");
        }
        if (req.getSupplierId() != null) {
            po.setSupplier(supplierRepository.findById(req.getSupplierId())
                    .orElseThrow(() -> new IllegalArgumentException("Supplier not found")));
        } else {
            po.setSupplier(null);
        }
        po.setNotes(req.getNotes());
        po.getItems().clear();

        for (PurchaseOrderItemRequest itemReq : req.getItems()) {
            Stock stock = stockRepository.findById(itemReq.getStockId())
                    .orElseThrow(() -> new IllegalArgumentException("Stock not found: " + itemReq.getStockId()));
            PurchaseOrderItem item = new PurchaseOrderItem();
            item.setPurchaseOrder(po);
            item.setStock(stock);
            item.setOrderedQuantity(itemReq.getQuantity());
            item.setUnitCost(itemReq.getUnitCost());
            po.getItems().add(item);
        }

        return toResponse(poRepository.save(po));
    }

    @Transactional
    public PurchaseOrderResponse send(UUID id) {
        PurchaseOrder po = findOrThrow(id);
        if (po.getStatus() != PurchaseOrderStatus.DRAFT) {
            throw new IllegalArgumentException("Only DRAFT orders can be sent");
        }
        po.setStatus(PurchaseOrderStatus.SENT);
        return toResponse(poRepository.save(po));
    }

    @Transactional
    public PurchaseOrderResponse receive(UUID id, String username) {
        PurchaseOrder po = findOrThrow(id);
        if (po.getStatus() == PurchaseOrderStatus.RECEIVED) {
            throw new IllegalArgumentException("Order already received");
        }
        if (po.getStatus() == PurchaseOrderStatus.CANCELLED) {
            throw new IllegalArgumentException("Cannot receive a cancelled order");
        }

        for (PurchaseOrderItem item : po.getItems()) {
            Stock stock = item.getStock();
            stock.setQuantity(stock.getQuantity() + item.getOrderedQuantity());
            item.setReceivedQuantity(item.getOrderedQuantity());
            stockRepository.save(stock);
            movementService.record(stock, MovementType.IN, item.getOrderedQuantity(),
                    "Purchase Order received", "PO-" + po.getId(), username);
        }

        po.setStatus(PurchaseOrderStatus.RECEIVED);
        return toResponse(poRepository.save(po));
    }

    @Transactional
    public PurchaseOrderResponse cancel(UUID id) {
        PurchaseOrder po = findOrThrow(id);
        if (po.getStatus() == PurchaseOrderStatus.RECEIVED) {
            throw new IllegalArgumentException("Cannot cancel a received order");
        }
        po.setStatus(PurchaseOrderStatus.CANCELLED);
        return toResponse(poRepository.save(po));
    }

    public void delete(UUID id) {
        PurchaseOrder po = findOrThrow(id);
        if (po.getStatus() != PurchaseOrderStatus.DRAFT) {
            throw new IllegalArgumentException("Only DRAFT orders can be deleted");
        }
        poRepository.deleteById(id);
    }

    private PurchaseOrder findOrThrow(UUID id) {
        return poRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Purchase order not found: " + id));
    }

    private PurchaseOrderResponse toResponse(PurchaseOrder po) {
        List<PurchaseOrderItemResponse> items = po.getItems().stream().map(item -> {
            BigDecimal total = item.getUnitCost() != null
                    ? item.getUnitCost().multiply(BigDecimal.valueOf(item.getOrderedQuantity()))
                    : null;
            return PurchaseOrderItemResponse.builder()
                    .id(item.getId())
                    .stockId(item.getStock().getId())
                    .stockName(item.getStock().getName())
                    .stockSku(item.getStock().getSku())
                    .orderedQuantity(item.getOrderedQuantity())
                    .unitCost(item.getUnitCost())
                    .receivedQuantity(item.getReceivedQuantity())
                    .totalCost(total)
                    .build();
        }).toList();

        BigDecimal totalCost = items.stream()
                .filter(i -> i.getTotalCost() != null)
                .map(PurchaseOrderItemResponse::getTotalCost)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return PurchaseOrderResponse.builder()
                .id(po.getId())
                .supplierId(po.getSupplier() != null ? po.getSupplier().getId() : null)
                .supplierName(po.getSupplier() != null ? po.getSupplier().getName() : null)
                .status(po.getStatus())
                .notes(po.getNotes())
                .items(items)
                .totalCost(totalCost)
                .createdAt(po.getCreatedAt())
                .updatedAt(po.getUpdatedAt())
                .build();
    }
}
