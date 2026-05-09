package com.warehouse.controller;

import com.warehouse.dto.PurchaseOrderRequest;
import com.warehouse.dto.PurchaseOrderResponse;
import com.warehouse.service.PurchaseOrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/purchase-orders")
public class PurchaseOrderController {

    private final PurchaseOrderService poService;

    public PurchaseOrderController(PurchaseOrderService poService) {
        this.poService = poService;
    }

    @GetMapping
    public ResponseEntity<List<PurchaseOrderResponse>> getAll() {
        return ResponseEntity.ok(poService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PurchaseOrderResponse> getById(@PathVariable UUID id) {
        return ResponseEntity.ok(poService.getById(id));
    }

    @PostMapping
    public ResponseEntity<PurchaseOrderResponse> create(@Valid @RequestBody PurchaseOrderRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(poService.create(req));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PurchaseOrderResponse> update(@PathVariable UUID id, @Valid @RequestBody PurchaseOrderRequest req) {
        return ResponseEntity.ok(poService.update(id, req));
    }

    @PutMapping("/{id}/send")
    public ResponseEntity<PurchaseOrderResponse> send(@PathVariable UUID id) {
        return ResponseEntity.ok(poService.send(id));
    }

    @PutMapping("/{id}/receive")
    public ResponseEntity<PurchaseOrderResponse> receive(@PathVariable UUID id, Authentication auth) {
        return ResponseEntity.ok(poService.receive(id, auth.getName()));
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<PurchaseOrderResponse> cancel(@PathVariable UUID id) {
        return ResponseEntity.ok(poService.cancel(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        poService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
