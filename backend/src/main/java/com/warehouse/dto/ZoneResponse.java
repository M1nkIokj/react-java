package com.warehouse.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public class ZoneResponse {
    private UUID id;
    private String name;
    private String description;
    private LocalDateTime createdAt;

    public ZoneResponse() {}

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private UUID id;
        private String name;
        private String description;
        private LocalDateTime createdAt;

        public Builder id(UUID v) { this.id = v; return this; }
        public Builder name(String v) { this.name = v; return this; }
        public Builder description(String v) { this.description = v; return this; }
        public Builder createdAt(LocalDateTime v) { this.createdAt = v; return this; }

        public ZoneResponse build() {
            ZoneResponse r = new ZoneResponse();
            r.id = id; r.name = name; r.description = description; r.createdAt = createdAt;
            return r;
        }
    }

    public UUID getId() { return id; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
