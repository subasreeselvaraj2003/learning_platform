package com.learningplatform.controller;

import com.learningplatform.model.Quiz;
import com.learningplatform.model.Question;
import com.learningplatform.model.Option;
import com.learningplatform.repository.QuizRepository;
import com.learningplatform.repository.QuestionRepository;
import com.learningplatform.repository.OptionRepository;
import com.learningplatform.model.QuizResult;
import com.learningplatform.model.StudentAnswer;
import com.learningplatform.service.QuizService;
import org.springframework.security.access.prepost.PreAuthorize;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/api/quizzes")
@RequiredArgsConstructor
public class QuizController {

    private final QuizService quizService;
    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;
    private final OptionRepository optionRepository;

    @PostMapping
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<Quiz> createQuiz(@RequestBody Quiz quiz) {
        return quizRepository.save(quiz);
    }

    @PostMapping("/questions")
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<Question> createQuestion(@RequestBody Question question) {
        return questionRepository.save(question);
    }

    @PostMapping("/options")
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<Option> createOption(@RequestBody Option option) {
        return optionRepository.save(option);
    }

    // Submit quiz
    @PostMapping("/{quizId}/submit/{studentId}")
    @PreAuthorize("hasRole('STUDENT') or hasRole('ADMIN')")
    public Mono<QuizResult> submitQuiz(
            @PathVariable Long quizId,
            @PathVariable Long studentId,
            @RequestBody Flux<StudentAnswer> answers) {

        return quizService.submitQuiz(quizId, studentId, answers);
    }

    @GetMapping
    public Flux<Quiz> getAllQuizzes() {
        return quizRepository.findAll();
    }

    @GetMapping("/course/{courseId}")
    public Flux<Quiz> getQuizzesByCourse(@PathVariable Long courseId) {
        return quizRepository.findByCourseId(courseId);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('INSTRUCTOR') or hasRole('ADMIN')")
    public Mono<Void> deleteQuiz(@PathVariable Long id) {
        return quizService.deleteQuiz(id);
    }
}
