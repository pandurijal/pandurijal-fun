import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Square, Volume2 } from 'lucide-react';
import Layout from '../components/Layout';

const DICTIONARY: Record<string, string> = {
  abang: 'wahyudi',
  anjing: 'zegong',
  ayo: 'poho',
  bacot: 'wogot',
  bau: 'nining',
  bajingan: 'pikimpo',
  beli: 'pebli',
  berapa: 'dorepa',
  banget: 'londet',
  buka: 'wegun',
  capek: 'hendro',
  gosong: 'andre',
  harimau: 'bertulo',
  ini: 'bipi',
  itu: 'kusu',
  izin: 'kemoy',
  jangan: 'wekwok',
  kamu: 'blamprut',
  ketemu: 'kemempu',
  makan: 'tumul',
  mabuk: 'praprab',
  macam: 'membrong',
  mandi: 'heru',
  marah: 'kewut',
  kelapa: 'boboy',
  ke: 'pret',
  kayak: 'plowi',
  lagi: 'pepot',
  mau: 'huto',
  menyala: 'suherman',
  rindu: 'jetpo',
  sama: 'buso',
  sawit: 'wowong',
  saya: 'prungtung',
  sayang: 'waktroy',
  selamat: 'lepopo',
  selingkuh: 'kelmutu',
  satu: 'lepa',
  setres: 'kempret',
  teman: 'tipok',
  terimakasih: 'goretupi',
  terserah: 'popotop',
  terus: 'leruk',
  tiga: 'herpo',
  toilet: 'ploipru',
  dua: 'poypoy',
  yaudah: 'babubah',
};

export default function BahasaHanduk() {
  const [input, setInput] = useState('');
  const [isDictionaryOpen, setIsDictionaryOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const translate = (text: string) => {
    let translated = text;
    Object.entries(DICTIONARY).forEach(([key, value]) => {
      const regex = new RegExp(`\\b${key}\\b`, 'gi');
      translated = translated.replace(regex, value);
    });
    return translated;
  };

  const translatedText = translate(input);
  const canSpeak = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  }, []);
  const preferredVoice = useMemo(() => {
    const lower = (s: string) => s.toLowerCase();

    const exact = voices.find((v) => v.lang === 'id-ID');
    if (exact) return exact;

    const idLang = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (idLang) return idLang;

    const idByName = voices.find((v) => lower(v.name).includes('indonesia'));
    if (idByName) return idByName;

    return undefined;
  }, [voices]);

  const stopSpeaking = () => {
    if (!canSpeak) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const speakTranslated = () => {
    if (!canSpeak) return;
    const text = translatedText.trim();
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    if (preferredVoice) {
      utterance.voice = preferredVoice;
      utterance.lang = preferredVoice.lang;
    } else {
      utterance.lang = 'id-ID';
    }
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    return () => {
      if (typeof window === 'undefined') return;
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    if (!canSpeak) return;

    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
    };
  }, [canSpeak]);

  return (
    <Layout>
      <div className="mb-8 md:mb-12">
        <Link 
          to="/" 
          className="inline-flex items-center text-sm text-black/40 hover:text-black transition-colors duration-200 mb-6 md:mb-8"
        >
          <span className="mr-2">←</span> Back to playground
        </Link>
        
        <h1 className="font-display text-3xl md:text-5xl font-medium leading-tight tracking-tight mb-3 md:mb-4">
          Bahasa Handuk
        </h1>
        <p className="text-base md:text-lg text-black/50 font-light">
          Translator Bahasa Handuk-nya Yatno (Tiktok:{' '}
          <a
            href="https://www.tiktok.com/@selaluyatno"
            target="_blank"
            rel="noreferrer"
            className="text-black/60 hover:text-black transition-colors duration-200 hover-underline"
          >
            @selaluyatno
          </a>
          )
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8 md:mb-12">
        <div className="space-y-3 md:space-y-4">
          <label className="block text-xs md:text-sm font-medium text-black/70 uppercase tracking-wide">
            Input (Indonesian)
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-48 md:h-64 p-4 md:p-6 rounded-2xl bg-white border border-black/10 focus:border-black/30 focus:ring-0 resize-none text-base md:text-lg leading-relaxed transition-colors duration-200 placeholder:text-black/20 focus:outline-none"
            placeholder="Tulis sesuatu di sini... (misal: saya lagi makan)"
          />
        </div>

        <div className="space-y-3 md:space-y-4">
          <div className="flex items-center justify-between gap-3">
            <label className="block text-xs md:text-sm font-medium text-black/70 uppercase tracking-wide">
              Output (Bahasa Handuk)
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={speakTranslated}
                disabled={!canSpeak || translatedText.trim().length === 0}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs md:text-sm text-black/70 hover:bg-black/[0.02] transition-colors disabled:opacity-40 disabled:hover:bg-white"
              >
                <Volume2 size={16} />
                Speak
              </button>
              <button
                type="button"
                onClick={stopSpeaking}
                disabled={!canSpeak || !isSpeaking}
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs md:text-sm text-black/70 hover:bg-black/[0.02] transition-colors disabled:opacity-40 disabled:hover:bg-white"
              >
                <Square size={16} />
                Stop
              </button>
            </div>
          </div>
          <div className="w-full h-48 md:h-64 p-4 md:p-6 rounded-2xl bg-black/[0.02] border border-black/5 text-base md:text-lg leading-relaxed overflow-y-auto">
            {translatedText ? (
              <p className="whitespace-pre-wrap">{translatedText}</p>
            ) : (
              <p className="text-black/20 italic">Translation will appear here...</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-amber-50 rounded-2xl overflow-hidden border border-amber-100 transition-all duration-300">
        <button 
          onClick={() => setIsDictionaryOpen(!isDictionaryOpen)}
          className="w-full flex items-center justify-between p-6 md:p-8 text-left hover:bg-amber-100/50 transition-colors"
        >
          <h3 className="font-display text-lg md:text-xl font-medium text-amber-900">
            Dictionary
          </h3>
          <div className="text-amber-900/40">
            {isDictionaryOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </button>
        
        {isDictionaryOpen && (
          <div className="p-6 md:p-8 pt-0 border-t border-amber-100/50">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mt-4">
              {Object.entries(DICTIONARY).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between bg-white/50 rounded-xl p-3 border border-amber-200/50">
                  <span className="font-medium text-amber-800 text-sm md:text-base">{key}</span>
                  <span className="text-amber-900/40 text-sm">→</span>
                  <span className="font-mono text-amber-700 text-sm md:text-base">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
