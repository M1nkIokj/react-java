package com.warehouse.service;

import com.warehouse.dto.SupplierRequest;
import com.warehouse.dto.SupplierResponse;
import com.warehouse.model.Supplier;
import com.warehouse.repository.SupplierRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class SupplierService {

    private final SupplierRepository supplierRepository;

    public SupplierService(SupplierRepository supplierRepository) {
        this.supplierRepository = supplierRepository;
    }

    public List<SupplierResponse> getAll() {
        return supplierRepository.findAll().stream().map(this::toResponse).toList();
    }

    public SupplierResponse getById(UUID id) {
        return toResponse(findOrThrow(id));
    }

    public SupplierResponse create(SupplierRequest req) {
        Supplier s = new Supplier();
        s.setName(req.getName().trim());
        s.setContactName(req.getContactName());
        s.setPhone(req.getPhone());
        s.setEmail(req.getEmail());
        s.setAddress(req.getAddress());
        return toResponse(supplierRepository.save(s));
    }

    public SupplierResponse update(UUID id, SupplierRequest req) {
        Supplier s = findOrThrow(id);
        s.setName(req.getName().trim());
        s.setContactName(req.getContactName());
        s.setPhone(req.getPhone());
        s.setEmail(req.getEmail());
        s.setAddress(req.getAddress());
        return toResponse(supplierRepository.save(s));
    }

    public void delete(UUID id) {
        if (!supplierRepository.existsById(id)) {
            throw new IllegalArgumentException("Supplier not found: " + id);
        }
        supplierRepository.deleteById(id);
    }

    public Supplier findOrThrow(UUID id) {
        return supplierRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Supplier not found: " + id));
    }

    public SupplierResponse toResponse(Supplier s) {
        return SupplierResponse.builder()
                .id(s.getId()).name(s.getName()).contactName(s.getContactName())
                .phone(s.getPhone()).email(s.getEmail()).address(s.getAddress())
                .createdAt(s.getCreatedAt()).build();
    }
}
