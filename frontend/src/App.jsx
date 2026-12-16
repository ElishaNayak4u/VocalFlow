
import { useState, useEffect } from 'react'
import './App.css'

// Identify browser voice gender for the preview feature.
const getVoiceGender = (name) => {
  if (/zira|google.*female|samantha|susan|karen|heera|priya|\bfemale\b|\bwoman\b/i.test(name)) {
    return 'Female'
  }

  if (/david|mark|daniel|ravi|alex|google.*male|\bmale\b|\bman\b/i.test(name)) {
    return 'Male'
  }

  return 'Unknown'
}

const languageCodes = {
  English: 'en',
  Hindi: 'hi',
  Spanish: 'es',
  French: 'fr'
}

function App() {
  const [text, setText] = useState('')
  const [language, setLanguage] = useState('English')
  const [audioUrl, setAudioUrl] = useState('')
  const [voice, setVoice] = useState('Female')
  const [status, setStatus] = useState('')
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [availableVoices, setAvailableVoices] = useState([])

  const sampleText =
    'Welcome to our Text-to-Speech application. Convert your written words into natural-sounding speech with ease.'

  // Load browser voices for the preview feature only.
  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      return
    }

    const loadVoices = () => {
      setAvailableVoices(window.speechSynthesis.getVoices())
    }

    loadVoices()

    window.speechSynthesis.addEventListener(
      'voiceschanged',
      loadVoices
    )

    return () => {
      window.speechSynthesis.removeEventListener(
        'voiceschanged',
        loadVoices
      )
    }
  }, [])

  // Fixed ElevenLabs voice choices, independent of browser voices.
  const voiceOptions = [
    { value: 'Female', label: 'Female' },
    { value: 'Male', label: 'Male' }
  ]

  // Generate real AI speech through the Spring Boot backend.
  const handleGenerate = async () => {
    if (!text.trim()) {
      setStatus('Please enter some text before generating speech.')
      return
    }

    if (text.length > 5000) {
      setStatus('Text cannot exceed 5000 characters.')
      return
    }

    try {
      setIsGenerating(true)
      setStatus('Generating AI speech...')

      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }

      const response = await fetch('http://localhost:8080/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          text: text.trim(),
          language: language,
          voice: voice
        })
      })

      if (!response.ok) {
        const contentType = response.headers.get('content-type') || ''

        let errorMessage = 'Speech generation failed.'

        if (contentType.includes('application/json')) {
          const data = await response.json()
          errorMessage = data.error || errorMessage
        }

        setStatus(errorMessage)
        return
      }

      const audioBlob = await response.blob()
      const newAudioUrl = URL.createObjectURL(audioBlob)

      setAudioUrl(previousUrl => {
        if (previousUrl) {
          URL.revokeObjectURL(previousUrl)
        }

        return newAudioUrl
      })

      setStatus('AI speech generated successfully!')
    } catch (error) {
      console.error('Speech generation error:', error)
      setStatus('Unable to connect to VocalFlow backend.')
    } finally {
      setIsGenerating(false)
    }
  }

  // Preview uses a browser voice. Generated speech uses ElevenLabs.
  const handlePreview = () => {
    if (!('speechSynthesis' in window)) {
      setStatus('Your browser does not support speech preview.')
      return
    }

    const languageCode = languageCodes[language]

    const matchingVoices = availableVoices.filter(v =>
      v.lang.toLowerCase().startsWith(languageCode)
    )

    if (matchingVoices.length === 0) {
      setStatus(
        'Browser preview is unavailable for this language. You can still generate AI speech.'
      )
      return
    }

    window.speechSynthesis.cancel()

    const selectedVoice =
      matchingVoices.find(v => getVoiceGender(v.name) === voice) ||
      matchingVoices[0]

    const utterance = new SpeechSynthesisUtterance(
      'Hello! This is a preview of your selected voice.'
    )

    utterance.voice = selectedVoice
    utterance.lang = selectedVoice.lang

    utterance.onstart = () => {
      setIsSpeaking(true)
      setStatus(`Previewing browser voice: ${selectedVoice.name}`)
    }

    utterance.onend = () => {
      setIsSpeaking(false)
      setStatus('Voice preview completed!')
    }

    utterance.onerror = () => {
      setIsSpeaking(false)
      setStatus('Unable to play voice preview.')
    }

    window.speechSynthesis.speak(utterance)
  }

  const handleStop = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }

    setIsSpeaking(false)
    setStatus('Speech stopped.')
  }

  const handleClear = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }

    setText('')
    setStatus('')
    setIsSpeaking(false)

    if (audioUrl) {
      URL.revokeObjectURL(audioUrl)
      setAudioUrl('')
    }
  }

  const handleLanguageChange = (newLanguage) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }

    setLanguage(newLanguage)
    setVoice('Female')
    setStatus('')
    setIsSpeaking(false)
  }

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">♫</span>
          <span>Vocal<span className="brand-highlight">Flow</span></span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#converter">Text to Speech</a>
          <a href="#about">About</a>
        </nav>

        <span className="header-label">AI VOICE STUDIO</span>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-badge">
            <span className="live-dot"></span>
            YOUR PERSONAL VOICE STUDIO
          </div>

          <h1>
            Give your words
            <br />
            a <span>voice.</span>
          </h1>

          <p className="hero-description">
            Transform your written text into speech.
            Simple, accessible and designed for everyone.
          </p>

          <a href="#converter" className="hero-button">
            Start converting <span>→</span>
          </a>
        </section>

        <section className="converter-section" id="converter">
          <div className="section-heading">
            <div>
              <span className="eyebrow">TEXT CONVERTER</span>
              <h2>Create your speech</h2>
              <p>Enter your text and customize your voice settings.</p>
            </div>

            <div className="step-label">01 / 02</div>
          </div>

          <div className="converter-card">
            <div className="card-top">
              <div>
                <span className="field-title">YOUR TEXT</span>
                <span className="field-subtitle">
                  What would you like to say?
                </span>
              </div>

              <button
                className="sample-button"
                onClick={() => {
                  setText(sampleText)
                  setStatus('')
                }}
              >
                + Try sample text
              </button>
            </div>

            <textarea
              value={text}
              onChange={(e) => {
                setText(e.target.value)
                setStatus('')
              }}
              placeholder="Start typing or paste your text here..."
              maxLength={5000}
            />

            <div className="character-counter">
              <span>{text.length} / 5000 characters</span>
              <span>{5000 - text.length} remaining</span>
            </div>

            <div className="text-footer">
              <span>Maximum 5,000 characters</span>
              <span>{text.length} / 5,000</span>
            </div>

            <button className="sample-button"
              onClick={handleClear}
              disabled={isGenerating}
            >
             Clear Text
            </button>

            <div className="settings-divider"></div>

            <div className="settings-grid">
              <div className="setting">
                <label htmlFor="language">LANGUAGE</label>

                <select
                  id="language"
                  value={language}
                  onChange={(e) =>
                    handleLanguageChange(e.target.value)
                  }
                >
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </div>

              <div className="setting">
                <label htmlFor="voice">AVAILABLE VOICE</label>

                <select
                  id="voice"
                  value={voice}
                  onChange={(e) => {
                    setVoice(e.target.value)
                    setStatus('')
                  }}
                >
                  {voiceOptions.map(option => (
                    <option
                      key={option.value}
                      value={option.value}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              className="sample-button"
              onClick={handlePreview}
              disabled={isSpeaking || isGenerating}
            >
              Preview Voice
            </button>

            <button
              className="generate-button"
              onClick={handleGenerate}
              disabled={isGenerating || isSpeaking}
            >
              <span>♫</span>
              {isGenerating ? 'Generating...' : 'Generate Speech'}
              <span className="arrow">→</span>
            </button>

            {isSpeaking && (
              <button className="sample-button" onClick={handleStop}>
                Stop Speech
              </button>
            )}

            {audioUrl && (
              <div className="audio-player">
                <h3>Your Generated Speech</h3>

                <audio controls src={audioUrl}>
                  Your browser does not support audio playback.
                </audio>

                <a href={audioUrl} download="vocalflow.mp3">
                  Download MP3
                </a>
              </div>
            )}

            {status && (
              <p className="status-message" role="status">
                {status}
              </p>
            )}

            <p className="privacy-note">
              Your words deserve to be heard. Make every voice count.
            </p>
          </div>
        </section>

        <section className="features" id="about">
          <div className="feature">
            <span className="feature-icon">◎</span>
            <h3>Easy to use</h3>
            <p>A simple interface for effortless text conversion.</p>
          </div>

          <div className="feature">
            <span className="feature-icon">◉</span>
            <h3>Multiple languages</h3>
            <p>Choose from different languages for your speech.</p>
          </div>

          <div className="feature">
            <span className="feature-icon">♫</span>
            <h3>Voice options</h3>
            <p>Customize your speech with voice preferences.</p>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home">
          <span className="brand-icon">♫</span>
          Vocal<span className="brand-highlight">Flow</span>
        </a>

        <p>Making technology speak your language.</p>
        <span>© 2026 VocalFlow. All rights reserved.</span>
      </footer>
    </div>
  )
}

export default App
