package com.warehouse.dto;

import java.math.BigDecimal;

public class ReportSummaryResponse {
    private long totalSkus;
    private BigDecimal totalInventoryValue;
    private long lowStockCount;
    private long movementsLast30Days;

    public ReportSummaryResponse() {}

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private long totalSkus, lowStockCount, movementsLast30Days;
        private BigDecimal totalInventoryValue;

        public Builder totalSkus(long v) { this.totalSkus = v; return this; }
        public Builder totalInventoryValue(BigDecimal v) { this.totalInventoryValue = v; return this; }
        public Builder lowStockCount(long v) { this.lowStockCount = v; return this; }
        public Builder movementsLast30Days(long v) { this.movementsLast30Days = v; return this; }

        public ReportSummaryResponse build() {
            ReportSummaryResponse r = new ReportSummaryResponse();
            r.totalSkus = totalSkus; r.totalInventoryValue = totalInventoryValue;
            r.lowStockCount = lowStockCount; r.movementsLast30Days = movementsLast30Days;
            return r;
        }
    }

    public long getTotalSkus() { return totalSkus; }
    public BigDecimal getTotalInventoryValue() { return totalInventoryValue; }
    public long getLowStockCount() { return lowStockCount; }
    public long getMovementsLast30Days() { return movementsLast30Days; }
}
