package com.learningplatform.service;

import com.learningplatform.model.*;
import com.learningplatform.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizRepository quizRepository; // Added
    private final QuestionRepository questionRepository;
    private final OptionRepository optionRepository;
    private final StudentAnswerRepository studentAnswerRepository;
    private final QuizResultRepository quizResultRepository;
    private final EnrollmentService enrollmentService;

    public Mono<QuizResult> submitQuiz(Long quizId, Long studentId, Flux<StudentAnswer> answers) {

        // 1. First fetch the quiz to get the courseId
        return quizRepository.findById(quizId)
                .flatMap(quiz -> {
                    Long courseId = quiz.getCourseId(); // Now courseId is available!

                    // 2. Then proceed with the existing logic
                    return questionRepository.findByQuizId(quizId)
                            .collectList()
                            .flatMap(questions -> {
                                int totalQuestions = questions.size();

                                return answers
                                        .flatMap(answer -> optionRepository
                                                .findByIdAndIsCorrectTrue(answer.getSelectedOptionId())
                                                .map(option -> 1)
                                                .defaultIfEmpty(0)
                                                .zipWith(studentAnswerRepository.save(answer))
                                                .map(tuple -> tuple.getT1()))
                                        .reduce(0, Integer::sum)
                                        .flatMap(score -> {
                                            QuizResult result = new QuizResult();
                                            result.setQuizId(quizId);
                                            result.setStudentId(studentId);
                                            result.setScore(score);
                                            result.setTotalQuestions(totalQuestions);
                                            result.setSubmittedAt(LocalDateTime.now());

                                            return quizResultRepository.save(result)
                                                    .flatMap(savedResult -> enrollmentService
                                                            .checkAndMarkCompletion(studentId, courseId) // Fixed!
                                                            .thenReturn(savedResult));
                                        });
                            });
                });
    }

    public Mono<Void> deleteQuiz(Long id) {
        // Simple delete for now, assuming cascade or no strict FK in R2DBC
        return quizRepository.deleteById(id);
    }
}