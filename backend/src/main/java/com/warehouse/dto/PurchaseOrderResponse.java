package com.warehouse.dto;

import com.warehouse.model.PurchaseOrderStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public class PurchaseOrderResponse {
    private UUID id;
    private UUID supplierId;
    private String supplierName;
    private PurchaseOrderStatus status;
    private String notes;
    private List<PurchaseOrderItemResponse> items;
    private BigDecimal totalCost;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public PurchaseOrderResponse() {}

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private UUID id, supplierId;
        private String supplierName, notes;
        private PurchaseOrderStatus status;
        private List<PurchaseOrderItemResponse> items;
        private BigDecimal totalCost;
        private LocalDateTime createdAt, updatedAt;

        public Builder id(UUID v) { this.id = v; return this; }
        public Builder supplierId(UUID v) { this.supplierId = v; return this; }
        public Builder supplierName(String v) { this.supplierName = v; return this; }
        public Builder status(PurchaseOrderStatus v) { this.status = v; return this; }
        public Builder notes(String v) { this.notes = v; return this; }
        public Builder items(List<PurchaseOrderItemResponse> v) { this.items = v; return this; }
        public Builder totalCost(BigDecimal v) { this.totalCost = v; return this; }
        public Builder createdAt(LocalDateTime v) { this.createdAt = v; return this; }
        public Builder updatedAt(LocalDateTime v) { this.updatedAt = v; return this; }

        public PurchaseOrderResponse build() {
            PurchaseOrderResponse r = new PurchaseOrderResponse();
            r.id = id; r.supplierId = supplierId; r.supplierName = supplierName;
            r.status = status; r.notes = notes; r.items = items; r.totalCost = totalCost;
            r.createdAt = createdAt; r.updatedAt = updatedAt;
            return r;
        }
    }

    public UUID getId() { return id; }
    public UUID getSupplierId() { return supplierId; }
    public String getSupplierName() { return supplierName; }
    public PurchaseOrderStatus getStatus() { return status; }
    public String getNotes() { return notes; }
    public List<PurchaseOrderItemResponse> getItems() { return items; }
    public BigDecimal getTotalCost() { return totalCost; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
