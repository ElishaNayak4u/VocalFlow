
package com.vocalflow.backend.controller;

import com.vocalflow.backend.service.ElevenLabsService;

import java.io.IOException;
import java.util.Map;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class TtsController {

    private static final String FEMALE_VOICE_ID =
            "EXAVITQu4vr4xnSDxMaL";

    private static final String MALE_VOICE_ID =
            "CwhRBWXzGAHq8TQ4Fs17";

    private final ElevenLabsService elevenLabsService;

    public TtsController(ElevenLabsService elevenLabsService) {
        this.elevenLabsService = elevenLabsService;
    }

    @PostMapping("/api/tts")
    public ResponseEntity<?> generateSpeech(
            @RequestBody Map<String, String> request) {

        String text = request.get("text");
        String language = request.get("language");
        String voice = request.get("voice");

        if (text == null || text.trim().isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Text cannot be empty."));
        }

        if (text.length() > 5000) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error",
                            "Text cannot exceed 5000 characters."));
        }

        if (language == null || language.trim().isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Language is required."));
        }

        if (voice == null || voice.trim().isEmpty()) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Voice is required."));
        }

        String selectedVoice = voice.trim().toLowerCase();
        String voiceId;

        if (selectedVoice.equals("female")
                || selectedVoice.contains("female")
                || selectedVoice.contains("woman")
                || selectedVoice.contains("sarah")) {

            voiceId = FEMALE_VOICE_ID;

        } else if (selectedVoice.equals("male")
                || selectedVoice.contains("male")
                || selectedVoice.contains("man")
                || selectedVoice.contains("roger")
                || selectedVoice.contains("adam")
                || selectedVoice.contains("david")) {

            voiceId = MALE_VOICE_ID;

        } else {
            return ResponseEntity.badRequest()
                    .body(Map.of("error",
                            "Please select a Male or Female voice."));
        }

        try {
            byte[] audio = elevenLabsService.generateSpeech(
                    text.trim(), voiceId
            );

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION,
                            "inline; filename=\"vocalflow.mp3\"")
                    .contentType(MediaType.parseMediaType("audio/mpeg"))
                    .body(audio);

        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();

            return ResponseEntity.internalServerError()
                    .body(Map.of("error",
                            "Speech generation was interrupted."));

        } catch (IOException | IllegalStateException e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", e.getMessage()));
        }
    }
}
