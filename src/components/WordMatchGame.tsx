import { useState } from 'react';
import { Check } from 'lucide-react';
import { SpeakButton } from './SpeakButton';

interface WordPair {
  en: string;
  it: string;
}

const PAIRS: WordPair[] = [
  { en: 'tower', it: 'torre' },
  { en: 'river', it: 'fiume' },
  { en: 'bridge', it: 'ponte' },
  { en: 'museum', it: 'museo' },
  { en: 'tall', it: 'alto' },
  { en: 'beautiful', it: 'bello/a' },
];

const SHUFFLED_IT = ['ponte', 'torre', 'alto', 'museo', 'bello/a', 'fiume'];

interface WordMatchGameProps {
  matched: string[];
  onChangeMatched: (next: string[]) => void;
}

export function WordMatchGame({ matched, onChangeMatched }: WordMatchGameProps) {
  const [selectedEn, setSelectedEn] = useState<string | null>(null);
  const [gentleHint, setGentleHint] = useState<string>('');

  function handleSelectEn(en: string) {
    if (matched.includes(en)) return;
    setSelectedEn(en);
    setGentleHint('');
  }

  function handleSelectIt(itWord: string) {
    if (!selectedEn) {
      setGentleHint('Prima tocca una parola in inglese a sinistra.');
      return;
    }
    const pair = PAIRS.find((p) => p.en === selectedEn);
    if (pair && pair.it === itWord) {
      if (!matched.includes(selectedEn)) {
        onChangeMatched([...matched, selectedEn]);
      }
      setSelectedEn(null);
      setGentleHint(`Bravissimo! "${pair.en}" vuol dire "${pair.it}".`);
    } else {
      setGentleHint('Quasi! Prova a guardare un’altra parola in italiano.');
    }
  }

  const allDone = matched.length === PAIRS.length;

  return (
    <div style={{ marginTop: 14 }}>
      <h3>Match the words (Abbina le parole)</h3>
      <p className="subtitle" style={{ marginBottom: 12 }}>
        Tocca prima una parola in inglese e poi la sua traduzione in italiano.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <strong style={{ color: '#2F6F92', fontSize: '0.9rem' }}>ENGLISH</strong>
          {PAIRS.map((p) => {
            const isMatched = matched.includes(p.en);
            const isSelected = selectedEn === p.en;
            return (
              <div key={p.en} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <button
                  type="button"
                  className={`chip-btn ${isMatched ? 'selected' : isSelected ? 'selected-primary' : ''}`}
                  style={{ flex: 1, justifyContent: 'space-between' }}
                  onClick={() => handleSelectEn(p.en)}
                >
                  <span>{p.en}</span>
                  {isMatched && <Check size={18} />}
                </button>
                <SpeakButton text={p.en} lang="en-GB" label="" small />
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <strong style={{ color: '#3D7E68', fontSize: '0.9rem' }}>ITALIANO</strong>
          {SHUFFLED_IT.map((itWord) => {
            const pair = PAIRS.find((p) => p.it === itWord);
            const isMatched = pair ? matched.includes(pair.en) : false;
            return (
              <button
                key={itWord}
                type="button"
                className={`chip-btn ${isMatched ? 'selected' : ''}`}
                style={{ width: '100%' }}
                onClick={() => handleSelectIt(itWord)}
                disabled={isMatched}
              >
                <span>{itWord}</span>
                {isMatched && <Check size={18} />}
              </button>
            );
          })}
        </div>
      </div>

      {gentleHint && <div className="gentle-banner">{gentleHint}</div>}
      {allDone && (
        <div className="gentle-banner">
          🌟 Fantastico! Hai abbinato tutte le parole di Parigi!
        </div>
      )}
    </div>
  );
}
