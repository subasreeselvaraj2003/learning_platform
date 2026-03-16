package com.learningplatform.controller;

import com.learningplatform.model.Question;
import com.learningplatform.repository.QuestionRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/questions")
@RequiredArgsConstructor
public class QuestionController {

    private final QuestionRepository questionRepository;

    // Create question for a quiz
    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<Question> createQuestion(@RequestBody Question question) {
        // expected body: { "quizId": 1, "questionText": "..." }
        return questionRepository.save(question);
    }

    // Get questions for a quiz
    @GetMapping("/quiz/{quizId}")
    public Flux<Question> getQuestionsByQuiz(@PathVariable Long quizId) {
        return questionRepository.findByQuizId(quizId);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<Void> deleteQuestion(@PathVariable Long id) {
        return questionRepository.deleteById(id);
    }
}
