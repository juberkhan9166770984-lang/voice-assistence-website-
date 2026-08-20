import React, { useState } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { motion } from 'framer-motion';
import { Mic, MicOff, Sparkles, Trash2, Bot, User } from 'lucide-react';

const App = () => {
  // 1. Hooks (Hamesha top level par)
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Hello! Main aapka AI Voice Assistant hoon. Kahiaye, main aapki kya madad kar sakta hoon?' }
  ]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Voice Command Listener Setup
  const commands = [
    {
      command: '*',
      callback: (userSpeech) => {
        if (userSpeech.trim()) {
          SpeechRecognition.stopListening();
          processWithAI(userSpeech);
        }
      }
    }
  ];

  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } =
    useSpeechRecognition({ commands });

  // 2. Text-to-Speech (AI Voice Output)
  const speak = (text) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  // 3. AI Processing Logic
  const processWithAI = async (userQuery) => {
    setIsProcessing(true);
    setMessages((prev) => [...prev, { sender: 'user', text: userQuery }]);

    setTimeout(() => {
      let aiResponse = "Mujhe aapki baat samajh aayi. Kya aap iske baare mein aur detail chahte hain?";
      const queryLower = userQuery.toLowerCase();
      
      if (queryLower.includes('hello') || queryLower.includes('namaste')) {
        aiResponse = "Namaste! Kaise hain aap?";
      } else if (queryLower.includes('time') || queryLower.includes('samay')) {
        aiResponse = `Abhi ka samay hai ${new Date().toLocaleTimeString()}`;
      } else if (queryLower.includes('project')) {
        aiResponse = "Yeh ek React, Speech Web API aur AI integration se bana live voice dashboard hai!";
      }

      setMessages((prev) => [...prev, { sender: 'ai', text: aiResponse }]);
      setIsProcessing(false);
      speak(aiResponse);
    }, 1200);
  };

  if (!browserSupportsSpeechRecognition) {
    return <div style={{ color: 'white', padding: '20px' }}>Browser Speech API support nahi karta. Chrome use karein.</div>;
  }

  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', color: '#f8fafc', fontFamily: 'sans-serif', padding: '24px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        
        {/* Header */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', borderBottom: '1px solid #334155', paddingBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ background: '#6366f1', padding: '10px', borderRadius: '12px', display: 'flex' }}>
              <Sparkles size={24} color="white" />
            </div>
            <div>
              <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>AI Voice Assistant Dashboard</h1>
              <span style={{ fontSize: '12px', color: '#94a3b8' }}>Real-time Speech Engine & Dynamic UI</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#1e293b', padding: '8px 16px', borderRadius: '20px', border: '1px solid #334155' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: listening ? '#ef4444' : isSpeaking ? '#10b981' : '#64748b' }}></span>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>
              {listening ? 'Listening...' : isSpeaking ? 'Speaking...' : isProcessing ? 'Thinking...' : 'Idle'}
            </span>
          </div>
        </header>

        {/* Central Visualizer & Mic Control */}
        <div style={{ background: '#1e293b', borderRadius: '16px', padding: '40px', textAlign: 'center', marginBottom: '32px', border: '1px solid #334155' }}>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '140px', position: 'relative' }}>
            {(listening || isSpeaking) && (
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0.2, 0.6] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                style={{
                  position: 'absolute',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: listening ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'
                }}
              />
            )}

            <button
              onClick={() => {
                if (listening) {
                  SpeechRecognition.stopListening();
                } else {
                  resetTranscript();
                  SpeechRecognition.startListening({ continuous: false });
                }
              }}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                border: 'none',
                background: listening ? '#ef4444' : '#6366f1',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 2
              }}
            >
              {listening ? <MicOff size={32} /> : <Mic size={32} />}
            </button>
          </div>

          <p style={{ marginTop: '16px', color: '#94a3b8', fontSize: '14px' }}>
            {listening ? 'Boliye... Main sun raha hoon' : 'Mic button dabayein aur bolna shuru karein'}
          </p>

          {transcript && (
            <div style={{ marginTop: '16px', padding: '12px', background: '#0f172a', borderRadius: '8px', color: '#e2e8f0', fontSize: '14px' }}>
              <strong>Aapne kaha:</strong> "{transcript}"
            </div>
          )}
        </div>

        {/* Conversation Feed */}
        <div style={{ background: '#1e293b', borderRadius: '16px', padding: '24px', border: '1px solid #334155' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ margin: 0, fontSize: '16px' }}>Conversation Log</h3>
            <button
              onClick={() => setMessages([])}
              style={{ background: 'transparent', border: 'none', color: '#64748b', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
            >
              <Trash2 size={16} /> Clear Chat
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '300px', overflowY: 'auto' }}>
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%'
                }}
              >
                {msg.sender === 'ai' && (
                  <div style={{ background: '#6366f1', minWidth: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Bot size={18} color="white" />
                  </div>
                )}
                
                <div
                  style={{
                    padding: '12px 16px',
                    borderRadius: '12px',
                    background: msg.sender === 'user' ? '#3b82f6' : '#0f172a',
                    color: 'white',
                    fontSize: '14px'
                  }}
                >
                  {msg.text}
                </div>

                {msg.sender === 'user' && (
                  <div style={{ background: '#475569', minWidth: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <User size={18} color="white" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;