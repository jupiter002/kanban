package com.kanban.backend.service;

import java.util.List;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kanban.backend.dto.BoardResponse;
import com.kanban.backend.dto.CreateBoardRequest;
import com.kanban.backend.dto.UpdateBoardRequest;
import com.kanban.backend.entity.Board;
import com.kanban.backend.exception.NotFoundException;
import com.kanban.backend.repository.BoardRepository;

@Service 
@Transactional(readOnly = true)
public class BoardService {
    
    private final BoardRepository boardRepository;

    public BoardService(BoardRepository boardRepository){
        this.boardRepository = boardRepository;
    }

    public List<BoardResponse> findAll() {
        return boardRepository.findAll(Sort.by("createdAt")).stream()
                                    .map(BoardResponse::from)
                                    .toList();
    }

    @Transactional
    public BoardResponse create(CreateBoardRequest request) {
        Board saved = boardRepository.save(new Board(request.title(), request.description()));
        return BoardResponse.from(saved);
    }

    @Transactional
    public BoardResponse update(Long id, UpdateBoardRequest request) {
        Board board = getBoard(id);
        board.update(request.title(), request.description());
        return BoardResponse.from(board);
    }

    @Transactional
    public void delete(Long id) {
        boardRepository.delete(getBoard(id));
    }

    private Board getBoard(Long id) {
        return boardRepository.findById(id)
                            .orElseThrow(() -> new NotFoundException("보드를 찾을 수 없습니다. 보드ID=" + id));
    }
}
