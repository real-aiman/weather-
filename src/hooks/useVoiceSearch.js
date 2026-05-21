import { useState, useEffect, useRef } from 'react';

const useVoiceSearch = (onComplete, onFailure) => {
  const [isListening, setIsListening] = useState(false);
  const recognizerRef = useRef(null);

  useEffect(() => {
    const SpeechClass = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechClass) return;

    const rec = new SpeechClass();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = 'en-US';

    rec.onstart = () => setIsListening(true);
    rec.onend = () => setIsListening(false);
    rec.onresult = (e) => onComplete(e.results[0][0].transcript);
    rec.onerror = (e) => {
      onFailure('Voice error: ' + e.error);
      setIsListening(false);
    };

    recognizerRef.current = rec;
  }, [onComplete, onFailure]);

  const toggleListening = () => {
    if (!recognizerRef.current) {
      onFailure('Voice recognition not supported in this browser.');
      return;
    }
    try {
      recognizerRef.current.start();
    } catch {
      recognizerRef.current.stop();
    }
  };

  return { isListening, toggleListening };
};

export default useVoiceSearch;