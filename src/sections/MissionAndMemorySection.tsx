import { Printer } from 'lucide-react';
import { CityChoice, DiaryState, PhotoKey, PhotosMap, YesNoOption } from '../types/diary';
import { PhotoUploadCard } from '../components/PhotoUploadCard';
import { SpeakButton } from '../components/SpeakButton';

interface SectionProps {
  state: DiaryState;
  photos: PhotosMap;
  updateField: <K extends keyof DiaryState>(key: K, value: DiaryState[K]) => void;
  onSavePhoto: (key: PhotoKey, dataUrl: string) => void;
  onDeletePhoto: (key: PhotoKey) => void;
  onPrint: () => void;
}

const EMOTIONS = [
  { id: 'FELICE', label: '😊 FELICE' },
  { id: 'CURIOSO', label: '🧐 CURIOSO' },
  { id: 'EMOZIONATO', label: '🤩 EMOZIONATO' },
  { id: 'STANCO', label: '😴 STANCO' },
  { id: 'SORPRESO', label: '😮 SORPRESO' },
];

export function MissionAndMemorySection({
  state,
  photos,
  updateField,
  onSavePhoto,
  onDeletePhoto,
  onPrint,
}: SectionProps) {
  function toggleEmotion(id: string) {
    const exists = state.ricordoEmozioni.includes(id);
    updateField(
      'ricordoEmozioni',
      exists ? state.ricordoEmozioni.filter((e) => e !== id) : [...state.ricordoEmozioni, id]
    );
  }

  function renderYesNo(value: YesNoOption, onChange: (v: YesNoOption) => void) {
    return (
      <div className="chips-wrap" style={{ marginBottom: 14 }}>
        <button
          type="button"
          className={`chip-btn ${value === 'SI' ? 'selected' : ''}`}
          onClick={() => onChange('SI')}
        >
          ✅ SÌ
        </button>
        <button
          type="button"
          className={`chip-btn ${value === 'NO' ? 'selected-primary' : ''}`}
          onClick={() => onChange('NO')}
        >
          ❌ NO
        </button>
      </div>
    );
  }

  const cityChoices: { id: CityChoice; label: string }[] = [
    { id: 'BREMA', label: '🇩🇪 BREMA' },
    { id: 'PARIGI', label: '🇫🇷 PARIGI' },
    { id: 'TUTTE_E_DUE', label: '🌍 TUTTE E DUE' },
  ];

  return (
    <div>
      {/* Missione Speciale */}
      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-badge">LA MIA MISSIONE SPECIALE</div>
            <h2>🔍 Il turista curioso</h2>
            <p className="subtitle">Osservo, cerco e scopro!</p>
          </div>
          <SpeakButton text="La mia missione speciale. Il turista curioso. Osservo, cerco e scopro!" />
        </div>

        {/* Brema */}
        <div className="card card-soft">
          <h3>🇩🇪 A BREMA</h3>
          <label className="field-label">Ho visto i Musicanti di Brema?</label>
          {renderYesNo(state.missioneBremaMusicanti, (v) => updateField('missioneBremaMusicanti', v))}

          <PhotoUploadCard
            photoKey="missione_brema"
            title="Foto dei Musicanti di Brema (o un tuo ricordo)"
            photoUrl={photos.missione_brema}
            onSavePhoto={onSavePhoto}
            onDeletePhoto={onDeletePhoto}
          />

          <label className="field-label">Ho assaggiato qualcosa di nuovo a Brema?</label>
          {renderYesNo(state.missioneBremaCibo, (v) => updateField('missioneBremaCibo', v))}
          <input
            type="text"
            className="text-input"
            value={state.missioneBremaCiboCosa}
            onChange={(e) => updateField('missioneBremaCiboCosa', e.target.value)}
            placeholder="Che cosa hai assaggiato?"
          />
        </div>

        {/* Parigi */}
        <div className="card card-soft" style={{ marginBottom: 0 }}>
          <h3>🇫🇷 A PARIGI</h3>
          <label className="field-label">Ho visto la Torre Eiffel?</label>
          {renderYesNo(state.missioneParigiTorre, (v) => updateField('missioneParigiTorre', v))}

          <PhotoUploadCard
            photoKey="missione_parigi"
            title="Foto della Torre Eiffel (o un tuo ricordo)"
            photoUrl={photos.missione_parigi}
            onSavePhoto={onSavePhoto}
            onDeletePhoto={onDeletePhoto}
          />

          <label className="field-label">Ho assaggiato qualcosa di nuovo a Parigi?</label>
          {renderYesNo(state.missioneParigiCibo, (v) => updateField('missioneParigiCibo', v))}
          <input
            type="text"
            className="text-input"
            value={state.missioneParigiCiboCosa}
            onChange={(e) => updateField('missioneParigiCiboCosa', e.target.value)}
            placeholder="Che cosa hai assaggiato? (Es. croissant, crêpe...)"
          />
        </div>
      </div>

      {/* Il Mio Ricordo */}
      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-badge">IL MIO RICORDO</div>
            <h2>⭐ La mia esperienza</h2>
            <p className="subtitle">Ripenso al viaggio e scelgo le risposte.</p>
          </div>
          <SpeakButton text="Il mio ricordo. La mia esperienza. Ripenso al viaggio e scelgo le risposte." />
        </div>

        <div className="field-group">
          <label className="field-label">La città che mi è piaciuta di più:</label>
          <div className="chips-wrap">
            {cityChoices.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip-btn ${state.ricordoCittaPreferita === c.id ? 'selected' : ''}`}
                onClick={() => updateField('ricordoCittaPreferita', c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field-group">
          <label className="field-label">Il posto che mi è piaciuto di più è:</label>
          <input
            type="text"
            className="text-input"
            value={state.ricordoPostoPreferito}
            onChange={(e) => updateField('ricordoPostoPreferito', e.target.value)}
            placeholder="Scrivi qui..."
          />
        </div>

        <div className="field-group">
          <label className="field-label">La cosa più divertente che ho fatto:</label>
          <input
            type="text"
            className="text-input"
            value={state.ricordoCosaDivertente}
            onChange={(e) => updateField('ricordoCosaDivertente', e.target.value)}
            placeholder="Scrivi qui..."
          />
        </div>

        <div className="field-group">
          <label className="field-label">Una cosa nuova che ho scoperto:</label>
          <input
            type="text"
            className="text-input"
            value={state.ricordoCosaNuova}
            onChange={(e) => updateField('ricordoCosaNuova', e.target.value)}
            placeholder="Scrivi qui..."
          />
        </div>

        <div className="field-group">
          <label className="field-label">Come mi sono sentito? (puoi sceglierne anche più di una)</label>
          <div className="chips-wrap">
            {EMOTIONS.map((em) => {
              const selected = state.ricordoEmozioni.includes(em.id);
              return (
                <button
                  key={em.id}
                  type="button"
                  className={`chip-btn ${selected ? 'selected' : ''}`}
                  onClick={() => toggleEmotion(em.id)}
                >
                  {em.label}
                </button>
              );
            })}
          </div>
        </div>

        <PhotoUploadCard
          photoKey="ricordo_finale"
          title="INCOLLA QUI LA FOTO PIÙ BELLA DEL VIAGGIO"
          photoUrl={photos.ricordo_finale}
          onSavePhoto={onSavePhoto}
          onDeletePhoto={onDeletePhoto}
        />
      </div>

      {/* Diploma finale */}
      <div className="card card-accent" style={{ textAlign: 'center', padding: '28px 20px' }}>
        <div style={{ fontSize: '2.4rem', marginBottom: 8 }}>🏆</div>
        <h2>BRAVO {state.nome ? state.nome.toUpperCase() : ''}!</h2>
        <p style={{ fontWeight: 700, color: '#2F6F92', fontSize: '1.1rem', marginBottom: 18 }}>
          QUESTO DIARIO L&apos;HO REALIZZATO IO!
        </p>
        <button type="button" className="btn-sage" onClick={onPrint}>
          <Printer size={20} />
          Stampa / Salva Diario in PDF
        </button>
      </div>
    </div>
  );
}
