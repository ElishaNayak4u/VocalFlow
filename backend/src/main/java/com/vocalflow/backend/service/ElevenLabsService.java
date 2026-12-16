
package com.vocalflow.backend.service;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

import org.springframework.stereotype.Service;

@Service
public class ElevenLabsService {

    private static final String DEFAULT_VOICE_ID =
            "pNInz6obpgDQGcFmaJgB";

    private static final String API_URL =
            "https://api.elevenlabs.io/v1/text-to-speech/";

    private final HttpClient httpClient = HttpClient.newHttpClient();

    // Keep the existing method working until the controller is updated.
    public byte[] generateSpeech(String text)
            throws IOException, InterruptedException {

        return generateSpeech(text, DEFAULT_VOICE_ID);
    }

    // Generate speech using the selected voice ID.
    public byte[] generateSpeech(String text, String voiceId)
            throws IOException, InterruptedException {

        String apiKey = System.getenv("ELEVENLABS_API_KEY");

        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException(
                    "ElevenLabs API key is not configured."
            );
        }

        if (voiceId == null || voiceId.isBlank()) {
            throw new IllegalArgumentException(
                    "A valid voice ID is required."
            );
        }

        String jsonBody = "{"
                + "\"text\":\"" + escapeJson(text) + "\","
                + "\"model_id\":\"eleven_multilingual_v2\""
                + "}";

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(API_URL + voiceId
                        + "?output_format=mp3_44100_128"))
                .header("xi-api-key", apiKey)
                .header("Content-Type", "application/json")
                .header("Accept", "audio/mpeg")
                .POST(HttpRequest.BodyPublishers.ofString(jsonBody))
                .build();

        HttpResponse<byte[]> response = httpClient.send(
                request,
                HttpResponse.BodyHandlers.ofByteArray()
        );

        if (response.statusCode() != 200) {
            throw new IOException(
                    "ElevenLabs API error: "
                    + response.statusCode()
                    + " - "
                    + new String(response.body())
            );
        }

        return response.body();
    }

    private String escapeJson(String text) {
        return text.replace("\\", "\\\\")
                   .replace("\"", "\\\"")
                   .replace("\n", "\\n")
                   .replace("\r", "\\r")
                   .replace("\t", "\\t");
    }
}
