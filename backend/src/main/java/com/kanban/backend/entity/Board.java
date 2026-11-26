package com.kanban.backend.entity;

import java.time.Instant;

import jakarta.persistence.*;


@Entity
@Table(name = "boards")
public class Board {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column (nullable = false, length = 100)
    private String title;

    @Column (nullable = true, length = 500)
    private String description;

    @Column (nullable = false, updatable = false)
    private Instant createdAt;

    @Column (nullable = false)
    private Instant updatedAt;

    protected Board() {}

    private static String normalize(String value) {
        return (value == null || value.isBlank()) ? null : value.strip();
    }

    public Board(String title, String description) {
        Instant now = Instant.now();
        this.title = title;
        this.description = normalize(description);
        this.createdAt = now;
        this.updatedAt = now;
    }

    public void update(String newTitle, String newDescription) {
        this.title = newTitle;
        this.description = normalize(newDescription);
        this.updatedAt = Instant.now();
    }

    public Long getId() {
        return id;
    }
    public String getTitle() {
        return title;
    }
    public String getDescription() {
        return description;
    }
    public Instant getCreatedAt() {
        return createdAt;
    }
    public Instant getUpdatedAt() {
        return updatedAt;
    }

}
