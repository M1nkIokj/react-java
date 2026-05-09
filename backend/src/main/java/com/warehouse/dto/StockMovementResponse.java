package com.warehouse.dto;

import com.warehouse.model.MovementType;
import java.time.LocalDateTime;
import java.util.UUID;

public class StockMovementResponse {
    private UUID id;
    private UUID stockId;
    private String stockName;
    private String stockSku;
    private MovementType movementType;
    private Integer quantity;
    private String reason;
    private String reference;
    private String createdBy;
    private LocalDateTime createdAt;

    public StockMovementResponse() {}

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private UUID id, stockId;
        private String stockName, stockSku, reason, reference, createdBy;
        private MovementType movementType;
        private Integer quantity;
        private LocalDateTime createdAt;

        public Builder id(UUID v) { this.id = v; return this; }
        public Builder stockId(UUID v) { this.stockId = v; return this; }
        public Builder stockName(String v) { this.stockName = v; return this; }
        public Builder stockSku(String v) { this.stockSku = v; return this; }
        public Builder movementType(MovementType v) { this.movementType = v; return this; }
        public Builder quantity(Integer v) { this.quantity = v; return this; }
        public Builder reason(String v) { this.reason = v; return this; }
        public Builder reference(String v) { this.reference = v; return this; }
        public Builder createdBy(String v) { this.createdBy = v; return this; }
        public Builder createdAt(LocalDateTime v) { this.createdAt = v; return this; }

        public StockMovementResponse build() {
            StockMovementResponse r = new StockMovementResponse();
            r.id = id; r.stockId = stockId; r.stockName = stockName; r.stockSku = stockSku;
            r.movementType = movementType; r.quantity = quantity; r.reason = reason;
            r.reference = reference; r.createdBy = createdBy; r.createdAt = createdAt;
            return r;
        }
    }

    public UUID getId() { return id; }
    public UUID getStockId() { return stockId; }
    public String getStockName() { return stockName; }
    public String getStockSku() { return stockSku; }
    public MovementType getMovementType() { return movementType; }
    public Integer getQuantity() { return quantity; }
    public String getReason() { return reason; }
    public String getReference() { return reference; }
    public String getCreatedBy() { return createdBy; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
