'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useMaternalStore } from '@/lib/store/maternalStore';
import { useLanguage } from '@/lib/i18n';
import { calculateGestationalInfo } from '@/lib/utils/gestational';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  ShieldAlert, 
  Heart, 
  Globe2, 
  RefreshCw,
  HelpCircle,
  Trash2,
  AlertCircle,
  Stethoscope,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { MedicalDisclaimer } from '@/components/ui/MedicalDisclaimer';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  isEmergency?: boolean;
  disclaimer?: string;
  timestamp: string;
}

export default function AssistantPage() {
  const { t, language } = useLanguage();
  const { profile, pregnancy, healthRecords, symptomRecords, isDemoMode } = useMaternalStore();

  const gestCalc = calculateGestationalInfo(pregnancy.expectedDeliveryDate, pregnancy.manualWeek);
  const latestRec = healthRecords.length > 0 ? healthRecords[healthRecords.length - 1] : null;

  const initialGreeting = `Hello ${profile.name}! I am AmmaSakhi AI, your maternal health education companion. I am here to help answer questions about pregnancy milestones, nutrition, lactation, and wellness during your ${gestCalc.trimester} (Week ${gestCalc.estimatedWeek}).`;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'bot',
      text: initialGreeting,
      disclaimer: 'Educational information only — AmmaSakhi does not replace professional medical advice.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if a query was passed via URL from Education hub (?q=...)
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const queryParam = urlParams.get('q');
      if (queryParam) {
        handleSend(queryParam);
      }
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const starterQuestions = [
    "What does hemoglobin mean?",
    "What are general iron-rich foods?",
    "What should I know about breastfeeding?",
    "What is postpartum recovery?",
    "What are general pregnancy nutrition tips?",
    "Can you explain my health information?"
  ];

  const handleSend = async (customText?: string) => {
    const query = customText || input;
    if (!query.trim() || loading) return;

    setErrorMsg('');

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          language,
          isDemoMode,
          profile: {
            name: profile.name,
            age: profile.age,
            stage: pregnancy.status,
            gestationalWeek: gestCalc.estimatedWeek,
            dueDate: gestCalc.formattedDueDate,
          },
          latestVitals: latestRec ? {
            bp: latestRec.systolicBp && latestRec.diastolicBp ? `${latestRec.systolicBp}/${latestRec.diastolicBp}` : undefined,
            hemoglobin: latestRec.hemoglobin,
            bloodGlucose: latestRec.bloodGlucose,
            weight: latestRec.weightKg,
          } : undefined,
          recentSymptoms: symptomRecords.slice(-5).map(s => s.symptomName),
        })
      });

      if (!res.ok) {
        throw new Error('API server returned error');
      }

      const data = await res.json();

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: data.reply || "AmmaSakhi AI is temporarily unavailable. Please try again.",
        isEmergency: data.isEmergency,
        disclaimer: data.disclaimer || "Educational information only — AmmaSakhi does not replace professional medical advice.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("AI Chat error:", err);
      setErrorMsg("AmmaSakhi AI is temporarily unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setMessages([
      {
        id: Date.now().toString(),
        sender: 'bot',
        text: initialGreeting,
        disclaimer: 'Educational information only — AmmaSakhi does not replace professional medical advice.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setErrorMsg('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-100 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold mb-1">
            <Sparkles className="w-4 h-4 text-rose-600" />
            <span>Maternal Care AI Companion</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">AmmaSakhi AI</h1>
          <p className="text-slate-600 text-sm">Your maternal health education companion</p>
        </div>

        <div className="flex items-center gap-2">
          {isDemoMode && (
            <Badge variant="amber">Demo Mode — Anitha</Badge>
          )}

          <Button
            onClick={handleClear}
            variant="outline"
            size="sm"
            icon={<Trash2 className="w-4 h-4 text-slate-500" />}
          >
            <span>Clear Chat</span>
          </Button>
        </div>
      </div>

      <MedicalDisclaimer />

      {/* Demo Mode Notice */}
      {isDemoMode && (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-600 shrink-0" />
          <span>You are currently viewing fictional demo data for Anitha.</span>
        </div>
      )}

      {/* Error Alert if request failed */}
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-sm font-semibold flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <Button onClick={() => setErrorMsg('')} variant="ghost" size="sm">Dismiss</Button>
        </div>
      )}

      {/* Chat Box Container */}
      <div className="p-6 rounded-3xl bg-white border border-rose-100 shadow-xl flex flex-col h-[560px] justify-between">
        
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'bot' && (
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Bot className="w-5 h-5" />
                </div>
              )}

              <div
                className={`max-w-xl p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-tr-none shadow-md'
                    : msg.isEmergency
                    ? 'bg-rose-100 border-2 border-rose-500 text-rose-950 font-medium rounded-tl-none'
                    : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'
                }`}
              >
                <div className="whitespace-pre-line">{msg.text}</div>
                
                {/* Subtle AI Response Footer Disclaimer */}
                {msg.sender === 'bot' && msg.disclaimer && (
                  <div className="mt-2 pt-2 border-t border-slate-200/60 text-[10px] text-slate-500 font-medium flex items-center gap-1">
                    <Stethoscope className="w-3 h-3 text-purple-600 shrink-0" />
                    <span>{msg.disclaimer}</span>
                  </div>
                )}

                <div className={`text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-rose-200' : 'text-slate-400'}`}>
                  {msg.timestamp}
                </div>
              </div>

              {msg.sender === 'user' && (
                <div className="w-9 h-9 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-md">
                  <User className="w-5 h-5" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-rose-500 text-white flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5" />
              </div>
              <div className="p-4 rounded-2xl bg-slate-100 text-slate-500 text-xs flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin text-rose-500" />
                <span>AmmaSakhi AI is generating educational guidance...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Starter / Suggested Questions (Shown if only 1 message or user wants inspiration) */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-rose-500" />
            <span>Suggested Questions:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {starterQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="text-xs px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 transition-colors text-left font-medium cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="flex items-center gap-2 pt-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              maxLength={1000}
              placeholder="Ask AmmaSakhi AI about nutrition, symptoms, or baby care..."
              className="flex-1 px-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-rose-500 focus:outline-none text-sm text-slate-900"
            />
            <Button
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              variant="primary"
              size="md"
              icon={<Send className="w-4 h-4" />}
            >
              <span>Send</span>
            </Button>
          </div>

        </div>

      </div>

    </div>
  );
}
