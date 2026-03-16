package com.learningplatform.controller;

import com.learningplatform.model.Option;
import com.learningplatform.repository.OptionRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/options")
@RequiredArgsConstructor
public class OptionController {

    private final OptionRepository optionRepository;

    // Create option for a question
    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<Option> createOption(@RequestBody Option option) {
        // expected body: { "questionId": 1, "optionText": "...", "isCorrect": true/false }
        return optionRepository.save(option);
    }

    // Get options for a question
    @GetMapping("/question/{questionId}")
    public Flux<Option> getOptionsByQuestion(@PathVariable Long questionId) {
        return optionRepository.findByQuestionId(questionId);
    }
}
