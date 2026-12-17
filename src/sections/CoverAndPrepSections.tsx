import { Check } from 'lucide-react';
import { DiaryState, PhotoKey, PhotosMap } from '../types/diary';
import { PhotoUploadCard } from '../components/PhotoUploadCard';
import { SpeakButton } from '../components/SpeakButton';

interface SectionProps {
  state: DiaryState;
  photos: PhotosMap;
  updateField: <K extends keyof DiaryState>(key: K, value: DiaryState[K]) => void;
  onSavePhoto: (key: PhotoKey, dataUrl: string) => void;
  onDeletePhoto: (key: PhotoKey) => void;
}

export function CoverSection({ state, photos, updateField, onSavePhoto, onDeletePhoto }: SectionProps) {
  return (
    <div>
      <div className="card card-accent" style={{ textAlign: 'center' }}>
        <div className="section-badge">IL MIO DIARIO DI VIAGGIO</div>
        <h1>IL MIO VIAGGIO IN EUROPA</h1>
        <p style={{ fontSize: '1.15rem', fontWeight: 700, color: '#2F6F92', margin: '6px 0' }}>
          BREMA &nbsp;•&nbsp; PARIGI
        </p>
        <p style={{ fontSize: '1.05rem', margin: '4px 0 12px' }}>
          🇩🇪 GERMANIA &nbsp;&nbsp;&nbsp;&nbsp; 🇫🇷 FRANCIA
        </p>
        <SpeakButton text="Il mio viaggio in Europa: Brema e Parigi. Questo diario è il ricordo della mia avventura. Osservo, fotografo, racconto, conto." />
      </div>

      <div className="card">
        <PhotoUploadCard
          photoKey="copertina"
          title="INCOLLA QUI UNA FOTO DEL TUO VIAGGIO PREFERITA"
          photoUrl={photos.copertina}
          onSavePhoto={onSavePhoto}
          onDeletePhoto={onDeletePhoto}
        />

        <p style={{ textAlign: 'center', fontWeight: 600, color: '#3D7E68', marginBottom: 18 }}>
          Questo diario è il ricordo della mia avventura.
        </p>

        <div className="field-group">
          <label className="field-label">Il mio nome:</label>
          <input
            type="text"
            className="text-input"
            value={state.nome}
            onChange={(e) => updateField('nome', e.target.value)}
            placeholder="Scrivi il tuo nome..."
          />
        </div>

        <div className="field-group">
          <label className="field-label">Le date del viaggio:</label>
          <input
            type="text"
            className="text-input"
            value={state.dateViaggio}
            onChange={(e) => updateField('dateViaggio', e.target.value)}
            placeholder="Es. 12 - 18 aprile"
          />
        </div>

        <div
          style={{
            textAlign: 'center',
            padding: '12px',
            borderRadius: 14,
            background: '#F1F5F2',
            fontWeight: 700,
            color: '#2F6F92',
            letterSpacing: '0.03em',
          }}
        >
          OSSERVO • FOTOGRAFO • RACCONTO • CONTO
        </div>
      </div>
    </div>
  );
}

const VALIGIA_WORDS = ['FOTO', 'CITTÀ', 'PIAZZA', 'MUSEO', 'TORRE', 'TRENO', 'AMICO', 'BELLO'];

export function PrepSection({ state, updateField }: SectionProps) {
  function toggleWord(word: string) {
    const exists = state.valigiaParole.includes(word);
    const next = exists
      ? state.valigiaParole.filter((w) => w !== word)
      : [...state.valigiaParole, word];
    updateField('valigiaParole', next);
  }

  return (
    <div>
      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-badge">PRIMA DI PARTIRE</div>
            <h2>La mia missione da viaggiatore</h2>
            <p className="subtitle">Durante il viaggio sarò un fotografo, un esploratore e un narratore!</p>
          </div>
          <SpeakButton text="Prima di partire. La mia missione da viaggiatore. Durante il viaggio sarò un fotografo, un esploratore e un narratore!" />
        </div>

        <div className="card card-soft" style={{ marginBottom: 0 }}>
          <h3>CHE COSA DEVO FARE?</h3>
          <ol style={{ margin: '8px 0 0', paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <li>Scatto alcune fotografie.</li>
            <li>Scelgo quelle che mi piacciono di più.</li>
            <li>Le incollo nel diario.</li>
            <li>Scrivo o completo brevi frasi.</li>
            <li>Raccolgo alcuni numeri del viaggio.</li>
            <li>Al ritorno racconto la mia esperienza.</li>
          </ol>
        </div>
      </div>

      <div className="card">
        <div className="section-header">
          <div>
            <h2>🎒 La mia valigia delle parole</h2>
            <p className="subtitle">Tocca le parole che ti serviranno durante il viaggio per metterle in valigia:</p>
          </div>
          <SpeakButton text="La mia valigia delle parole. Tocca le parole che ti serviranno durante il viaggio." />
        </div>

        <div className="chips-wrap">
          {VALIGIA_WORDS.map((word) => {
            const selected = state.valigiaParole.includes(word);
            return (
              <button
                key={word}
                type="button"
                className={`chip-btn ${selected ? 'selected' : ''}`}
                onClick={() => toggleWord(word)}
              >
                {selected && <Check size={18} />}
                <span>{word}</span>
              </button>
            );
          })}
        </div>

        {state.valigiaParole.length > 0 && (
          <div className="gentle-banner">
            Hai messo {state.valigiaParole.length} {state.valigiaParole.length === 1 ? 'parola' : 'parole'} nella tua valigia!
          </div>
        )}
      </div>

      <div className="card card-warm">
        <strong>💛 RICORDA</strong>
        <p style={{ margin: '6px 0 0' }}>
          Non devo fare tutto in una volta. Posso chiedere aiuto alla mamma. La cosa più importante è divertirmi e raccontare ciò che ho visto!
        </p>
      </div>
    </div>
  );
}
