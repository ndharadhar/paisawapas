"use client";

import { useState } from "react";

declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}

interface VoiceCaptureProps {
  onTranscript: (text: string) => void;
}

export default function VoiceCapture({
  onTranscript,
}: VoiceCaptureProps) {
  const [listening, setListening] = useState(false);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech Recognition is not supported in this browser."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.onresult = (event: any) => {
      const transcript =
        event.results[0][0].transcript;

      onTranscript(transcript);
    };

    recognition.start();
  };

  return (
    <button
      onClick={startListening}
      className={`w-full p-3 rounded text-white ${
        listening
          ? "bg-red-600"
          : "bg-green-600"
      }`}
    >
      {listening
        ? "🎤 Listening..."
        : "🎤 Start Speaking"}
    </button>
  );
}