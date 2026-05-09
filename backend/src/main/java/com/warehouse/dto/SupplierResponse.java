package com.warehouse.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public class SupplierResponse {
    private UUID id;
    private String name;
    private String contactName;
    private String phone;
    private String email;
    private String address;
    private LocalDateTime createdAt;

    public SupplierResponse() {}

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private UUID id;
        private String name;
        private String contactName;
        private String phone;
        private String email;
        private String address;
        private LocalDateTime createdAt;

        public Builder id(UUID v) { this.id = v; return this; }
        public Builder name(String v) { this.name = v; return this; }
        public Builder contactName(String v) { this.contactName = v; return this; }
        public Builder phone(String v) { this.phone = v; return this; }
        public Builder email(String v) { this.email = v; return this; }
        public Builder address(String v) { this.address = v; return this; }
        public Builder createdAt(LocalDateTime v) { this.createdAt = v; return this; }

        public SupplierResponse build() {
            SupplierResponse r = new SupplierResponse();
            r.id = id; r.name = name; r.contactName = contactName;
            r.phone = phone; r.email = email; r.address = address; r.createdAt = createdAt;
            return r;
        }
    }

    public UUID getId() { return id; }
    public String getName() { return name; }
    public String getContactName() { return contactName; }
    public String getPhone() { return phone; }
    public String getEmail() { return email; }
    public String getAddress() { return address; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
