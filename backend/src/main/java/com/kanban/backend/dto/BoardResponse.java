package com.kanban.backend.dto;

import java.time.Instant;

import com.kanban.backend.entity.Board;

public record BoardResponse(
        Long id,
        String title,
        String description,
        Instant createdAt,
        Instant updatedAt){

    public static BoardResponse from(Board board) {
        return new BoardResponse(
                board.getId(),
                board.getTitle(),
                board.getDescription(),
                board.getCreatedAt(),
                board.getUpdatedAt()
        );
    }

}

