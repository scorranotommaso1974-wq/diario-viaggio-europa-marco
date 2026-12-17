import { useEffect, useState } from 'react';
import { MessageCircle, Sparkles, Volume2, X } from 'lucide-react';
import { isSpeechSupported, speakText } from '../utils/speech';

interface BearTutorProps {
  step: number;
  nome: string;
}

interface StepScript {
  greeting: string;
  help: string;
  tip: string;
}

function getStepScript(step: number, nome: string): StepScript {
  const name = nome.trim() || 'Marco';
  const scripts: Record<number, StepScript> = {
    0: {
      greeting: `Ciao ${name}! Sono Freddy, il tuo orsetto esploratore! Pronto per il viaggio a Brema e Parigi?`,
      help: 'Qui puoi scegliere la foto preferita del viaggio, scrivere il tuo nome e le date.',
      tip: 'Non c’è fretta! Quando sei pronto, tocca "Avanti" in basso per aprire la valigia.',
    },
    1: {
      greeting: `Prepariamo la valigia, ${name}! Quali parole portiamo con noi?`,
      help: 'Tocca le parole che ti serviranno durante il viaggio per metterle nella valigia.',
      tip: 'Puoi fare una tappa alla volta e riposarti quando vuoi. Io resto qui con te!',
    },
    2: {
      greeting: 'Siamo arrivati a Brema, in Germania! Cosa fotografiamo oggi?',
      help: 'Scegli 2 o 3 cose dalla lista e carica due fotografie dalla fotocamera o dalla galleria.',
      tip: 'Se trovi i Musicanti di Brema, fagli una foto! Anche a me piacciono tantissimo gli animali musicisti!',
    },
    3: {
      greeting: `Raccontami la tua visita a Brema, ${name}!`,
      help: 'Metti la tua foto preferita di Brema e completa le frasi. Puoi toccare le parole di aiuto in basso.',
      tip: 'Non serve scrivere tanto: basta anche una parola sola che ti piace!',
    },
    4: {
      greeting: 'Che bello, impariamo parole in inglese e spagnolo su Brema!',
      help: 'Tocca le parole per completare le frasi e usa il pulsante 🔊 per ascoltare la pronuncia.',
      tip: 'Prova a ripetere "beautiful" e "bonita" ad alta voce insieme a me!',
    },
    5: {
      greeting: 'Benvenuti a Parigi, la città delle meraviglie! 🗼',
      help: 'Scegli cosa fotografare a Parigi e aggiungi due belle foto.',
      tip: 'Se vedi un dolce francese buono, fotografalo pure! Gli orsetti adorano i dolci!',
    },
    6: {
      greeting: `Qual è la tua foto preferita di Parigi, ${name}?`,
      help: 'Aggiungi la foto che ti piace di più e racconta cosa vedi usando le parole di aiuto.',
      tip: 'La parola "emozionante" o "luminoso" sta benissimo per Parigi!',
    },
    7: {
      greeting: 'Giochiamo con le parole di Parigi in inglese e spagnolo!',
      help: 'Completa le frasi sulla Torre Eiffel e poi prova il gioco "Match the words" abbinando inglese e italiano.',
      tip: 'Nel gioco delle parole tocca prima una parola a sinistra e poi la sua traduzione a destra. Sei fortissimo!',
    },
    8: {
      greeting: 'Evviva i numeri! Usiamo insieme la Linea del 20!',
      help: 'Prima copia i chilometri con l’aiuto della mamma, poi risolvi i 4 piccoli problemi usando la Linea del 20.',
      tip: 'Tocca il primo numero sulla linea, poi fai piccoli salti con "+1 avanti" o "-1 indietro" fino al risultato!',
    },
    9: {
      greeting: `Sei arrivato alla fine del diario, ${name}! Sei un super esploratore! 🏆`,
      help: 'Completa la missione del turista curioso, scegli come ti sei sentito e metti la foto più bella del viaggio.',
      tip: 'Alla fine puoi premere "Stampa / Salva Diario in PDF" per mostrarlo a scuola. Bravo!!',
    },
  };
  return scripts[step] || scripts[0];
}

function FreddyBearSvg({ size = 56 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Ears */}
      <circle cx="24" cy="34" r="13" fill="#8C5A32" stroke="#5A371C" strokeWidth="3" />
      <circle cx="24" cy="34" r="6.5" fill="#C99364" />
      <circle cx="76" cy="34" r="13" fill="#8C5A32" stroke="#5A371C" strokeWidth="3" />
      <circle cx="76" cy="34" r="6.5" fill="#C99364" />

      {/* Head */}
      <ellipse cx="50" cy="56" rx="31" ry="29" fill="#9E683C" stroke="#5A371C" strokeWidth="3" />

      {/* Top Hat (FNAF inspired, cute & friendly) */}
      <rect x="33" y="21" width="34" height="6" rx="3" fill="#232931" />
      <rect x="39" y="8" width="22" height="15" rx="4" fill="#232931" />
      <rect x="39" y="18" width="22" height="3.5" fill="#3B7A9E" />

      {/* Friendly Eyes */}
      <circle cx="38" cy="50" r="5" fill="#FFFFFF" />
      <circle cx="38.5" cy="50" r="2.8" fill="#2B5B84" />
      <circle cx="39.5" cy="49" r="1" fill="#FFFFFF" />

      <circle cx="62" cy="50" r="5" fill="#FFFFFF" />
      <circle cx="61.5" cy="50" r="2.8" fill="#2B5B84" />
      <circle cx="62.5" cy="49" r="1" fill="#FFFFFF" />

      {/* Gentle Eyebrows */}
      <path d="M33 43 Q38 40 43 43" stroke="#5A371C" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M57 43 Q62 40 67 43" stroke="#5A371C" strokeWidth="2.5" strokeLinecap="round" />

      {/* Soft Muzzle */}
      <ellipse cx="50" cy="64" rx="15" ry="11.5" fill="#DFB68D" />

      {/* Nose */}
      <ellipse cx="50" cy="59" rx="5.5" ry="3.8" fill="#232931" />

      {/* Warm Smile */}
      <path
        d="M43 66 Q50 72 57 66"
        stroke="#5A371C"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Rosy Cheeks */}
      <circle cx="31" cy="60" r="3.5" fill="#E89A8E" opacity="0.55" />
      <circle cx="69" cy="60" r="3.5" fill="#E89A8E" opacity="0.55" />

      {/* Cute Black Bow Tie */}
      <polygon points="50,86 38,80 38,92" fill="#232931" />
      <polygon points="50,86 62,80 62,92" fill="#232931" />
      <circle cx="50" cy="86" r="3.5" fill="#3B7A9E" />
    </svg>
  );
}

export function BearTutor({ step, nome }: BearTutorProps) {
  const [open, setOpen] = useState(true);
  const [mode, setMode] = useState<'greeting' | 'help' | 'tip'>('greeting');

  const script = getStepScript(step, nome);

  useEffect(() => {
    setMode('greeting');
  }, [step]);

  const currentMessage =
    mode === 'greeting' ? script.greeting : mode === 'help' ? script.help : script.tip;

  if (!open) {
    return (
      <div className="bear-collapsed-wrap no-print">
        <button
          type="button"
          className="bear-fab"
          onClick={() => setOpen(true)}
          aria-label="Apri Freddy l'orsetto tutor"
        >
          <FreddyBearSvg size={44} />
          <span>Parla con Freddy</span>
        </button>
      </div>
    );
  }

  return (
    <section className="bear-card no-print" aria-label="Freddy l'orsetto tutor">
      <div className="bear-top">
        <div className="bear-avatar-wrap">
          <FreddyBearSvg size={64} />
        </div>
        <div className="bear-bubble">
          <div className="bear-name-row">
            <span className="bear-name">🎩 Freddy l&apos;Orsetto Tutor</span>
            <button
              type="button"
              className="bear-close-btn"
              onClick={() => setOpen(false)}
              aria-label="Nascondi Freddy"
              title="Riduci a icona"
            >
              <X size={16} />
            </button>
          </div>
          <p className="bear-text">{currentMessage}</p>
        </div>
      </div>

      <div className="bear-actions">
        <button
          type="button"
          className={`bear-chip ${mode === 'help' ? 'active' : ''}`}
          onClick={() => setMode('help')}
        >
          <MessageCircle size={15} />
          Cosa devo fare?
        </button>
        <button
          type="button"
          className={`bear-chip ${mode === 'tip' ? 'active' : ''}`}
          onClick={() => setMode('tip')}
        >
          <Sparkles size={15} />
          Dammi un consiglio!
        </button>
        {isSpeechSupported() && (
          <button
            type="button"
            className="bear-chip"
            onClick={() => speakText(currentMessage, 'it-IT')}
          >
            <Volume2 size={15} />
            Ascolta Freddy
          </button>
        )}
      </div>
    </section>
  );
}
