package com.learningplatform.service;

import com.learningplatform.dto.DashboardResponse;
import com.learningplatform.dto.StudentProgressResponse;
import com.learningplatform.model.User;
import com.learningplatform.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@Service
@RequiredArgsConstructor
public class AdminService {

        private final UserRepository userRepository;
        private final CourseRepository courseRepository;
        private final EnrollmentRepository enrollmentRepository;
        private final ProgressRepository progressRepository;
        private final LessonRepository lessonRepository;
        private final RoleRepository roleRepository;
        private final org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

        public Mono<DashboardResponse> getDashboardStats() {

                Mono<Long> totalUsers = userRepository.count();
                Mono<Long> totalCourses = courseRepository.count();
                Mono<Long> totalEnrollments = enrollmentRepository.count();

                Mono<Long> studentCount = roleRepository.findByName("STUDENT")
                                .flatMap(role -> userRepository.countByRoleId(role.getId()))
                                .switchIfEmpty(Mono.just(0L));

                Mono<Long> instructorCount = roleRepository.findByName("INSTRUCTOR")
                                .switchIfEmpty(roleRepository.findByName("instructor"))
                                .flatMap(role -> userRepository.countByRoleId(role.getId()))
                                .switchIfEmpty(Mono.just(0L));

                return Mono.zip(
                                totalUsers,
                                totalCourses,
                                totalEnrollments,
                                studentCount,
                                instructorCount).map(
                                                tuple -> new DashboardResponse(
                                                                tuple.getT1(),
                                                                tuple.getT2(),
                                                                tuple.getT3(),
                                                                tuple.getT4(),
                                                                tuple.getT5()));
        }

        public Flux<User> getAllUsers() {
                return userRepository.findAll();
        }

        public Mono<Void> deleteUser(Long id) {
                return userRepository.deleteById(id);
        }

        public Mono<Void> deleteCourse(Long id) {
                return courseRepository.deleteById(id);
        }

        public Flux<StudentProgressResponse> getCourseProgress(Long courseId) {

                Mono<Long> totalLessonsMono = lessonRepository.countByCourseId(courseId);

                return enrollmentRepository.findByCourseId(courseId)
                                .flatMap(enrollment -> totalLessonsMono.flatMapMany(totalLessons -> progressRepository
                                                .countByUserIdAndCourseIdAndCompletedTrue(
                                                                enrollment.getStudentId(),
                                                                courseId)
                                                .map(completed -> {

                                                        double percent = 0;

                                                        if (totalLessons > 0) {
                                                                percent = (completed * 100.0) /
                                                                                totalLessons;
                                                        }

                                                        return new StudentProgressResponse(
                                                                        enrollment.getStudentId(),
                                                                        courseId,
                                                                        percent);
                                                })));
        }

        public Mono<com.learningplatform.model.User> createUser(
                        com.learningplatform.dto.AdminUserCreateRequest request) {
                return userRepository.findByEmail(request.getEmail())
                                .flatMap(user -> Mono.<com.learningplatform.model.User>error(
                                                new RuntimeException("User already exists")))
                                .switchIfEmpty(
                                                roleRepository.findByName(request.getRole())
                                                                .switchIfEmpty(Mono.error(new RuntimeException("Role "
                                                                                + request.getRole() + " not found")))
                                                                .flatMap(role -> {
                                                                        com.learningplatform.model.User user = com.learningplatform.model.User
                                                                                        .builder()
                                                                                        .name(request.getName())
                                                                                        .email(request.getEmail())
                                                                                        .password(passwordEncoder
                                                                                                        .encode(request.getPassword()))
                                                                                        .roleId(role.getId())
                                                                                        .createdAt(java.time.LocalDateTime
                                                                                                        .now())
                                                                                        .build();
                                                                        return userRepository.save(user);
                                                                }));
        }
}