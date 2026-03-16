package com.learningplatform.config;

import com.learningplatform.security.JwtAuthenticationManager;
import com.learningplatform.security.JwtSecurityContextRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableReactiveMethodSecurity;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.server.SecurityWebFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsConfigurationSource;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

import java.util.Arrays;

@Configuration
@EnableReactiveMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationManager authenticationManager;
    private final JwtSecurityContextRepository securityContextRepository;

    @Bean
    public SecurityWebFilterChain securityWebFilterChain(ServerHttpSecurity http) {

        return http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(ServerHttpSecurity.CsrfSpec::disable)
                .authenticationManager(authenticationManager)
                .securityContextRepository(securityContextRepository)
                .httpBasic(ServerHttpSecurity.HttpBasicSpec::disable)
                .formLogin(ServerHttpSecurity.FormLoginSpec::disable)

                .authorizeExchange(exchange -> exchange

                        // 🔓 Public endpoints
                        .pathMatchers("/api/auth/**").permitAll()
                        .pathMatchers("/api/courses/**").permitAll()
                        .pathMatchers("/api/modules/**").permitAll()
                        .pathMatchers("/api/lessons/**").permitAll()
                        .pathMatchers("/api/quizzes/**").permitAll()
                        .pathMatchers("/ws/discussion/**").permitAll()
                        .pathMatchers("/api/notifications/**").permitAll()
                        .pathMatchers("/api/stats/**").permitAll()

                        // 🔹 INSTRUCTOR endpoints
                        .pathMatchers("/api/instructor/**").hasAnyRole("INSTRUCTOR", "ADMIN")

                        // 🔹 STUDENT endpoints
                        .pathMatchers("/api/student/**").hasAnyRole("STUDENT", "ADMIN")
                        // 3. Admin "catch-all" last (for any other admin-only routes)
                        .pathMatchers("/api/admin/**").hasRole("ADMIN")
                        // 🔐 Everything else must be authenticated
                        .anyExchange().authenticated())
                .build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOriginPatterns(Arrays.asList("*"));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("*"));
        configuration.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}