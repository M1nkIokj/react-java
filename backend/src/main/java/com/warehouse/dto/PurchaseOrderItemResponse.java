package com.warehouse.dto;

import java.math.BigDecimal;
import java.util.UUID;

public class PurchaseOrderItemResponse {
    private UUID id;
    private UUID stockId;
    private String stockName;
    private String stockSku;
    private Integer orderedQuantity;
    private BigDecimal unitCost;
    private Integer receivedQuantity;
    private BigDecimal totalCost;

    public PurchaseOrderItemResponse() {}

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private UUID id, stockId;
        private String stockName, stockSku;
        private Integer orderedQuantity, receivedQuantity;
        private BigDecimal unitCost, totalCost;

        public Builder id(UUID v) { this.id = v; return this; }
        public Builder stockId(UUID v) { this.stockId = v; return this; }
        public Builder stockName(String v) { this.stockName = v; return this; }
        public Builder stockSku(String v) { this.stockSku = v; return this; }
        public Builder orderedQuantity(Integer v) { this.orderedQuantity = v; return this; }
        public Builder unitCost(BigDecimal v) { this.unitCost = v; return this; }
        public Builder receivedQuantity(Integer v) { this.receivedQuantity = v; return this; }
        public Builder totalCost(BigDecimal v) { this.totalCost = v; return this; }

        public PurchaseOrderItemResponse build() {
            PurchaseOrderItemResponse r = new PurchaseOrderItemResponse();
            r.id = id; r.stockId = stockId; r.stockName = stockName; r.stockSku = stockSku;
            r.orderedQuantity = orderedQuantity; r.unitCost = unitCost;
            r.receivedQuantity = receivedQuantity; r.totalCost = totalCost;
            return r;
        }
    }

    public UUID getId() { return id; }
    public UUID getStockId() { return stockId; }
    public String getStockName() { return stockName; }
    public String getStockSku() { return stockSku; }
    public Integer getOrderedQuantity() { return orderedQuantity; }
    public BigDecimal getUnitCost() { return unitCost; }
    public Integer getReceivedQuantity() { return receivedQuantity; }
    public BigDecimal getTotalCost() { return totalCost; }
}
