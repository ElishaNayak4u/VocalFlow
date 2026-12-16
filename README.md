VocalFlow – Text-to-Speech Application

1. Project Overview

VocalFlow is a web-based Text-to-Speech (TTS) application that converts written text into natural-sounding speech. It provides a simple interface where users can enter text, select a language and voice preference, generate speech, listen to the audio, and download it as an MP3 file.

The application uses React for the frontend, Java Spring Boot for the backend, and the ElevenLabs API for AI-powered speech generation.

2. Features

- Convert written text into speech.
- Support for English, Hindi, Spanish, and French.
- Female and Male voice options.
- AI-powered speech generation using ElevenLabs.
- Preview voice functionality.
- Audio playback within the application.
- Download generated speech as an MP3 file.
- Clear text functionality.
- Sample text option.
- Character counter with a maximum limit of 5,000 characters.
- Input validation and error handling.
- Responsive user interface.

3. Technologies Used

Frontend
- React.js
- JavaScript
- HTML
- CSS
- Vite

Backend
- Java 21
- Spring Boot
- Maven
- REST API

Text-to-Speech Service
- ElevenLabs API

Development Tools
- Visual Studio Code
- Postman
- Git and GitHub
- Google Chrome

4. Project Architecture

The application follows a frontend-backend architecture.

1. The user enters text and selects a language and voice.
2. React sends the speech request to the Spring Boot backend.
3. The backend validates the input.
4. Spring Boot communicates with the ElevenLabs API.
5. ElevenLabs generates the speech audio.
6. The backend returns the generated audio to the frontend.
7. The user can play or download the generated MP3 file.


5. Project Structure

```text
text-to-speech/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       └── java/
│   │           └── com/vocalflow/
│   ├── pom.xml
│   └── application.properties
│
└── README.md
```

6. Installation and Setup

Prerequisites

- Java JDK 21
- Node.js and npm
- Maven 
- ElevenLabs API key


Step 1: Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL


Step 2: Start the Backend

Open a terminal and navigate to the backend folder:


cd backend


Configure your ElevenLabs API key as an environment variable named:

ELEVENLABS_API_KEY

Run the backend:


.\mvnw.cmd spring-boot:run


The backend runs at:


http://localhost:8080


Step 3: Start the Frontend

Open another terminal:


cd frontend
npm install
npm run dev


Open the frontend in your browser:
http://localhost:5173


7. API Endpoints

| Method | Endpoint    | Description                       |
|--------|-------------|-----------------------------------|
| POST   | /api/tts    | Generates speech from text        |
| GET    | /api/voices | Retrieves available voice options |
| GET    | /api/health | Checks backend health             |

Sample POST Request

json
{
     "text": "Welcome to VocalFlow.",
   "language": "English",
  "voice": "Female"
}

The API returns generated audio in MP3 format.

8. Input Validation

The application includes the following validations:

- Text input cannot be empty.
- Maximum text length is 5,000 characters.
- Invalid requests are handled with appropriate error messages.
- Backend API errors are handled by the frontend.

9. Testing

The application was tested for:

- Empty text validation.
- Character limit validation.
- Language selection.
- Female and Male voice selection.
- Speech generation.
- Audio playback.
- MP3 download.
- Clear text functionality.
- Backend API testing using Postman.
- Mobile responsiveness.

10. Future Enhancements

- Translation between source and target languages.
- Speech history.
- User authentication.
- Additional voice customization.
- File upload for text extraction.

11. Conclusion

VocalFlow demonstrates how modern web technologies and AI-powered speech services can be integrated to develop a practical Text-to-Speech application. It provides a simple and accessible way to convert written content into spoken audio.


**Project Name:** VocalFlow – Text-to-Speech Application  
**Backend:** Java Spring Boot  
**Frontend:** React.js  
**TTS Provider:** ElevenLabs API