
package com.vocalflow.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class VoiceController {

    @GetMapping("/api/voices")
    public List<String> getVoices() {
        return List.of("Female", "Male");
    }
}
