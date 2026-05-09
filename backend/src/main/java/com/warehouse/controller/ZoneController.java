package com.warehouse.controller;

import com.warehouse.dto.ZoneRequest;
import com.warehouse.dto.ZoneResponse;
import com.warehouse.service.ZoneService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/zones")
public class ZoneController {

    private final ZoneService zoneService;

    public ZoneController(ZoneService zoneService) {
        this.zoneService = zoneService;
    }

    @GetMapping
    public ResponseEntity<List<ZoneResponse>> getAll() {
        return ResponseEntity.ok(zoneService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ZoneResponse> getById(@PathVariable UUID id) {
        return ResponseEntity.ok(zoneService.getById(id));
    }

    @PostMapping
    public ResponseEntity<ZoneResponse> create(@Valid @RequestBody ZoneRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(zoneService.create(req));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ZoneResponse> update(@PathVariable UUID id, @Valid @RequestBody ZoneRequest req) {
        return ResponseEntity.ok(zoneService.update(id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        zoneService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
