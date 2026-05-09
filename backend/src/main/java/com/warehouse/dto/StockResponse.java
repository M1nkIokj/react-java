package com.warehouse.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public class StockResponse {
    private UUID id;
    private String name;
    private String sku;
    private Integer quantity;
    private String category;
    private String location;
    private UUID supplierId;
    private String supplierName;
    private BigDecimal price;
    private BigDecimal unitCost;
    private Integer minStock;
    private Integer maxStock;
    private boolean lowStock;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public StockResponse() { /* for JSON serialization */ }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private UUID id;
        private String name;
        private String sku;
        private Integer quantity;
        private String category;
        private String location;
        private UUID supplierId;
        private String supplierName;
        private BigDecimal price;
        private BigDecimal unitCost;
        private Integer minStock;
        private Integer maxStock;
        private boolean lowStock;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;

        public Builder id(UUID v) { this.id = v; return this; }
        public Builder name(String v) { this.name = v; return this; }
        public Builder sku(String v) { this.sku = v; return this; }
        public Builder quantity(Integer v) { this.quantity = v; return this; }
        public Builder category(String v) { this.category = v; return this; }
        public Builder location(String v) { this.location = v; return this; }
        public Builder supplierId(UUID v) { this.supplierId = v; return this; }
        public Builder supplierName(String v) { this.supplierName = v; return this; }
        public Builder price(BigDecimal v) { this.price = v; return this; }
        public Builder unitCost(BigDecimal v) { this.unitCost = v; return this; }
        public Builder minStock(Integer v) { this.minStock = v; return this; }
        public Builder maxStock(Integer v) { this.maxStock = v; return this; }
        public Builder lowStock(boolean v) { this.lowStock = v; return this; }
        public Builder createdAt(LocalDateTime v) { this.createdAt = v; return this; }
        public Builder updatedAt(LocalDateTime v) { this.updatedAt = v; return this; }

        public StockResponse build() {
            StockResponse r = new StockResponse();
            r.id = this.id;
            r.name = this.name;
            r.sku = this.sku;
            r.quantity = this.quantity;
            r.category = this.category;
            r.location = this.location;
            r.supplierId = this.supplierId;
            r.supplierName = this.supplierName;
            r.price = this.price;
            r.unitCost = this.unitCost;
            r.minStock = this.minStock;
            r.maxStock = this.maxStock;
            r.lowStock = this.lowStock;
            r.createdAt = this.createdAt;
            r.updatedAt = this.updatedAt;
            return r;
        }
    }

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getSku() { return sku; }
    public void setSku(String sku) { this.sku = sku; }
    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public UUID getSupplierId() { return supplierId; }
    public void setSupplierId(UUID supplierId) { this.supplierId = supplierId; }
    public String getSupplierName() { return supplierName; }
    public void setSupplierName(String supplierName) { this.supplierName = supplierName; }
    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }
    public BigDecimal getUnitCost() { return unitCost; }
    public void setUnitCost(BigDecimal unitCost) { this.unitCost = unitCost; }
    public Integer getMinStock() { return minStock; }
    public void setMinStock(Integer minStock) { this.minStock = minStock; }
    public Integer getMaxStock() { return maxStock; }
    public void setMaxStock(Integer maxStock) { this.maxStock = maxStock; }
    public boolean isLowStock() { return lowStock; }
    public void setLowStock(boolean lowStock) { this.lowStock = lowStock; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
