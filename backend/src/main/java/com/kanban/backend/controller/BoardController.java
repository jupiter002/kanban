package com.kanban.backend.controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;

import com.kanban.backend.dto.BoardResponse;
import com.kanban.backend.dto.CreateBoardRequest;
import com.kanban.backend.dto.UpdateBoardRequest;
import com.kanban.backend.service.BoardService;

import jakarta.validation.Valid;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;




@RestController 
@RequestMapping("/api/boards")

public class BoardController {
    
    private final BoardService boardService;

    public BoardController(BoardService boardService) {
            this.boardService = boardService;
    }

    @GetMapping
    public List<BoardResponse> list() {
        return boardService.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BoardResponse create(@Valid @RequestBody CreateBoardRequest request) {
        return boardService.create(request);
    }
    
    @PatchMapping("/{id}")
    public BoardResponse update(@PathVariable Long id, @Valid @RequestBody UpdateBoardRequest request) {
        return boardService.update(id, request);
    }
    
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        boardService.delete(id);
    }
}
