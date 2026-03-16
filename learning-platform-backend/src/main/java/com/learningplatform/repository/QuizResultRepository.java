package com.learningplatform.repository;

import com.learningplatform.model.QuizResult;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;

import java.util.List;
import reactor.core.publisher.Mono;

public interface QuizResultRepository extends ReactiveCrudRepository<QuizResult, Long> {
    @org.springframework.data.r2dbc.repository.Query("SELECT COUNT(DISTINCT quiz_id) FROM quiz_results WHERE student_id = :studentId AND quiz_id IN (:quizIds)")
    Mono<Long> countDistinctCompletedQuizzes(Long studentId, java.util.List<Long> quizIds);

    Mono<Long> countByStudentIdAndQuizIdIn(Long studentId, List<Long> quizIds);
}
