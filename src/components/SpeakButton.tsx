import { Volume2 } from 'lucide-react';
import { isSpeechSupported, speakText } from '../utils/speech';

interface SpeakButtonProps {
  text: string;
  lang?: 'it-IT' | 'en-GB' | 'es-ES';
  label?: string;
  small?: boolean;
}

export function SpeakButton({ text, lang = 'it-IT', label = 'Ascolta', small = false }: SpeakButtonProps) {
  if (!isSpeechSupported()) return null;

  return (
    <button
      type="button"
      className={small ? 'btn-speak btn-speak-sm' : 'btn-speak'}
      onClick={() => speakText(text, lang)}
      aria-label={`${label}: ${text}`}
    >
      <Volume2 size={small ? 16 : 18} />
      <span>{label}</span>
    </button>
  );
}
