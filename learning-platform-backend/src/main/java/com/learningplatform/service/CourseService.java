package com.learningplatform.service;

import com.learningplatform.dto.CourseRequest;
import com.learningplatform.dto.CourseResponseDTO;
import com.learningplatform.model.Course;
import com.learningplatform.repository.CourseRepository;
import com.learningplatform.repository.LessonRepository;
import com.learningplatform.repository.ModuleRepository;
import com.learningplatform.repository.QuizRepository;
import com.learningplatform.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
@RequiredArgsConstructor
@Slf4j
public class CourseService {

        private final CourseRepository courseRepository;
        private final UserRepository userRepository;
        private final ModuleRepository moduleRepository;
        private final LessonRepository lessonRepository;
        private final QuizRepository quizRepository;
        private final NotificationService notificationService;
        private final com.learningplatform.repository.RoleRepository roleRepository;

        // GET ALL
        public Flux<CourseResponseDTO> getAllCourses() {
                return courseRepository.findAll()
                                .flatMap(this::mapToResponseDTO);
        }

        // GET SINGLE
        public Mono<CourseResponseDTO> getCourseById(Long id) {
                return courseRepository.findById(id)
                                .switchIfEmpty(Mono.error(
                                                new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found")))
                                .flatMap(this::mapToResponseDTO);
        }

        // CREATE
        public Mono<CourseResponseDTO> createCourse(CourseRequest dto) {
                Course course = new Course();
                course.setTitle(dto.getTitle());
                course.setDescription(dto.getDescription());
                course.setInstructorId(dto.getInstructorId());

                return courseRepository.save(course)
                                .flatMap(c -> notificationService.sendNotification(c.getInstructorId(),
                                                "Your course '" + c.getTitle() + "' has been created successfully!")
                                                .thenMany(notificationService.notifyAllStudents(
                                                                "New course available: " + c.getTitle()))
                                                .then(Mono.just(c)))
                                .flatMap(this::mapToResponseDTO);
        }

        // UPDATE with ownership check
        public Mono<CourseResponseDTO> updateCourse(Long id, CourseRequest dto) {
                return courseRepository.findById(id)
                                .switchIfEmpty(Mono.error(
                                                new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found")))
                                .flatMap(existing -> {
                                        if (!existing.getInstructorId().equals(dto.getInstructorId())) {
                                                return Mono.error(
                                                                new ResponseStatusException(HttpStatus.FORBIDDEN,
                                                                                "You are not the owner of this course"));
                                        }
                                        existing.setTitle(dto.getTitle());
                                        existing.setDescription(dto.getDescription());
                                        return courseRepository.save(existing);
                                })
                                .flatMap(this::mapToResponseDTO);
        }

        // DELETE with ownership check
        public Mono<Void> deleteCourse(Long id, Long requesterId) {
                return courseRepository.findById(id)
                                .switchIfEmpty(Mono.error(
                                                new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found")))
                                .flatMap(existing -> {
                                        if (!existing.getInstructorId().equals(requesterId)) {
                                                return userRepository.findById(requesterId)
                                                                .flatMap(user -> roleRepository
                                                                                .findById(user.getRoleId()))
                                                                .cast(com.learningplatform.model.Role.class)
                                                                .flatMap(role -> {
                                                                        if ("ADMIN".equals(role.getName())) {
                                                                                return performDelete(existing);
                                                                        } else {
                                                                                return Mono.error(
                                                                                                new ResponseStatusException(
                                                                                                                HttpStatus.FORBIDDEN,
                                                                                                                "You are not the owner of this course"));
                                                                        }
                                                                });
                                        }
                                        return performDelete(existing);
                                });
        }

        private Mono<Void> performDelete(Course course) {
                Long id = course.getId();
                return lessonRepository.findByCourseId(id).flatMap(l -> lessonRepository.delete(l)).then()
                                .then(quizRepository.findByCourseId(id).flatMap(q -> quizRepository.delete(q)).then())
                                .then(moduleRepository.findByCourseId(id).flatMap(m -> moduleRepository.delete(m))
                                                .then())
                                .then(courseRepository.delete(course));
        }

        private Mono<CourseResponseDTO> mapToResponseDTO(Course course) {
                return Mono.zip(
                                userRepository.findById(course.getInstructorId())
                                                .map(user -> user.getName())
                                                .defaultIfEmpty("Unknown Instructor"),
                                lessonRepository.countByCourseId(course.getId())
                                                .defaultIfEmpty(0L),
                                quizRepository.findByCourseId(course.getId()).hasElements(),
                                lessonRepository.findByCourseId(course.getId())
                                                .map(com.learningplatform.model.Lesson::getId)
                                                .next()
                                                .defaultIfEmpty(0L))
                                .map(tuple -> CourseResponseDTO.builder()
                                                .id(course.getId())
                                                .title(course.getTitle())
                                                .description(course.getDescription())
                                                .instructorId(course.getInstructorId())
                                                .instructorName(tuple.getT1())
                                                .lessonCount(tuple.getT2().intValue())
                                                .hasQuiz(tuple.getT3())
                                                .firstLessonId(tuple.getT4() != 0L ? tuple.getT4() : null)
                                                .createdAt(course.getCreatedAt())
                                                .build());
        }

        public Flux<CourseResponseDTO> getAllWithInstructors() {
                return courseRepository.findAll()
                                .flatMap(this::mapToResponseDTO);
        }
}
