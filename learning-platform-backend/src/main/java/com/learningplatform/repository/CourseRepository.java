package com.learningplatform.repository;

import com.learningplatform.model.Course;
import org.springframework.data.repository.reactive.ReactiveCrudRepository;
import reactor.core.publisher.Flux;

public interface CourseRepository extends ReactiveCrudRepository<Course, Long> {
    Flux<Course> findAllByInstructorId(Long instructorId);
}
