package com.warehouse.service;

import com.warehouse.dto.ZoneRequest;
import com.warehouse.dto.ZoneResponse;
import com.warehouse.model.Zone;
import com.warehouse.repository.ZoneRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class ZoneService {

    private final ZoneRepository zoneRepository;

    public ZoneService(ZoneRepository zoneRepository) {
        this.zoneRepository = zoneRepository;
    }

    public List<ZoneResponse> getAll() {
        return zoneRepository.findAll().stream().map(this::toResponse).toList();
    }

    public ZoneResponse getById(UUID id) {
        return toResponse(findOrThrow(id));
    }

    public ZoneResponse create(ZoneRequest req) {
        if (zoneRepository.existsByNameIgnoreCase(req.getName())) {
            throw new IllegalArgumentException("Zone already exists: " + req.getName());
        }
        Zone z = new Zone();
        z.setName(req.getName().trim());
        z.setDescription(req.getDescription());
        return toResponse(zoneRepository.save(z));
    }

    public ZoneResponse update(UUID id, ZoneRequest req) {
        Zone z = findOrThrow(id);
        if (zoneRepository.existsByNameIgnoreCaseAndIdNot(req.getName(), id)) {
            throw new IllegalArgumentException("Zone already exists: " + req.getName());
        }
        z.setName(req.getName().trim());
        z.setDescription(req.getDescription());
        return toResponse(zoneRepository.save(z));
    }

    public void delete(UUID id) {
        if (!zoneRepository.existsById(id)) {
            throw new IllegalArgumentException("Zone not found: " + id);
        }
        zoneRepository.deleteById(id);
    }

    private Zone findOrThrow(UUID id) {
        return zoneRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Zone not found: " + id));
    }

    public ZoneResponse toResponse(Zone z) {
        return ZoneResponse.builder()
                .id(z.getId()).name(z.getName()).description(z.getDescription())
                .createdAt(z.getCreatedAt()).build();
    }
}
