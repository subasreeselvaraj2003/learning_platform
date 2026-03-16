package com.learningplatform.service;

import org.springframework.http.codec.multipart.FilePart;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class FileStorageService {

    private final Path rootLocation = Paths.get("uploads/videos");

    public FileStorageService() {
        try {
            Files.createDirectories(rootLocation);
        } catch (IOException e) {
            throw new RuntimeException("Could not initialize storage", e);
        }
    }

    public Mono<String> store(FilePart filePart) {
        String filename = UUID.randomUUID().toString() + "_" + filePart.filename();
        Path destination = rootLocation.resolve(filename);

        return filePart.transferTo(destination)
                .then(Mono.just(filename));
    }

    public Path load(String filename) {
        return rootLocation.resolve(filename);
    }
}
