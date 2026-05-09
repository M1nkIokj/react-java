package com.warehouse.service;

import com.warehouse.dto.ReportSummaryResponse;
import com.warehouse.model.Stock;
import com.warehouse.repository.StockMovementRepository;
import com.warehouse.repository.StockRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReportService {

    private final StockRepository stockRepository;
    private final StockMovementRepository movementRepository;

    public ReportService(StockRepository stockRepository, StockMovementRepository movementRepository) {
        this.stockRepository = stockRepository;
        this.movementRepository = movementRepository;
    }

    public ReportSummaryResponse getSummary() {
        List<Stock> stocks = stockRepository.findAll();

        BigDecimal totalValue = stocks.stream()
                .filter(s -> s.getUnitCost() != null && s.getQuantity() != null)
                .map(s -> s.getUnitCost().multiply(BigDecimal.valueOf(s.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long lowStockCount = stocks.stream()
                .filter(s -> s.getQuantity() <= s.getMinStock())
                .count();

        long movements30d = movementRepository.countByCreatedAtAfter(
                LocalDateTime.now().minusDays(30));

        return ReportSummaryResponse.builder()
                .totalSkus(stocks.size())
                .totalInventoryValue(totalValue)
                .lowStockCount(lowStockCount)
                .movementsLast30Days(movements30d)
                .build();
    }
}
