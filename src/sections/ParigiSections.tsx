import { Check } from 'lucide-react';
import { DiaryState, MoodOption, PhotoKey, PhotosMap } from '../types/diary';
import { PhotoUploadCard } from '../components/PhotoUploadCard';
import { SpeakButton } from '../components/SpeakButton';
import { WordBankInput } from '../components/WordBankInput';
import { WordMatchGame } from '../components/WordMatchGame';

interface SectionProps {
  state: DiaryState;
  photos: PhotosMap;
  updateField: <K extends keyof DiaryState>(key: K, value: DiaryState[K]) => void;
  onSavePhoto: (key: PhotoKey, dataUrl: string) => void;
  onDeletePhoto: (key: PhotoKey) => void;
}

const PARIGI_CHECKLIST = [
  'La Torre Eiffel',
  'Un ponte o il fiume Senna',
  'Un museo, una piazza o un dolce francese',
];

const PARIGI_IT_WORDS = [
  'alto',
  'grande',
  'famoso',
  'bello',
  'luminoso',
  'affollato',
  'divertente',
  'emozionante',
];

export function ParigiPhotoSection({ state, photos, updateField, onSavePhoto, onDeletePhoto }: SectionProps) {
  function toggleCheck(item: string) {
    const exists = state.parigiChecklist.includes(item);
    updateField(
      'parigiChecklist',
      exists ? state.parigiChecklist.filter((x) => x !== item) : [...state.parigiChecklist, item]
    );
  }

  const moodOptions: { value: MoodOption; label: string }[] = [
    { value: 'SI', label: '😊 SÌ' },
    { value: 'COSI_COSI', label: '😐 COSÌ COSÌ' },
    { value: 'NO', label: '🙁 NO' },
  ];

  return (
    <div>
      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-badge">TAPPA 2 • FRANCIA 🇫🇷</div>
            <h2>Alla scoperta di PARIGI</h2>
            <p className="subtitle">La città delle meraviglie! Scegli cosa fotografare.</p>
          </div>
          <SpeakButton text="Tappa 2, Francia. Alla scoperta di Parigi, la città delle meraviglie!" />
        </div>

        <div className="checklist-list">
          {PARIGI_CHECKLIST.map((item) => {
            const checked = state.parigiChecklist.includes(item);
            return (
              <button
                key={item}
                type="button"
                className={`check-row ${checked ? 'checked' : ''}`}
                onClick={() => toggleCheck(item)}
              >
                <span className="check-box">{checked && <Check size={18} />}</span>
                <span>{item}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h3>📷 FOTOGRAFIA DI PARIGI N. 1</h3>
        <PhotoUploadCard
          photoKey="parigi_1"
          title="Foto di Parigi N. 1"
          photoUrl={photos.parigi_1}
          onSavePhoto={onSavePhoto}
          onDeletePhoto={onDeletePhoto}
        />
        <WordBankInput
          label="Che cosa ho fotografato?"
          value={state.parigiFoto1Cosa}
          onChange={(v) => updateField('parigiFoto1Cosa', v)}
          placeholder="Es. La Torre Eiffel, la Senna..."
        />
        <WordBankInput
          label="Una parola per descriverlo:"
          value={state.parigiFoto1Parola}
          onChange={(v) => updateField('parigiFoto1Parola', v)}
          suggestions={PARIGI_IT_WORDS}
        />
      </div>

      <div className="card">
        <h3>📷 FOTOGRAFIA DI PARIGI N. 2</h3>
        <PhotoUploadCard
          photoKey="parigi_2"
          title="Foto di Parigi N. 2"
          photoUrl={photos.parigi_2}
          onSavePhoto={onSavePhoto}
          onDeletePhoto={onDeletePhoto}
        />
        <WordBankInput
          label="Che cosa ho fotografato?"
          value={state.parigiFoto2Cosa}
          onChange={(v) => updateField('parigiFoto2Cosa', v)}
          placeholder="Es. Un ponte, un dolce francese..."
        />
        <div className="field-group">
          <label className="field-label">Mi è piaciuto?</label>
          <div className="chips-wrap">
            {moodOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`chip-btn ${state.parigiFoto2Piaciuto === opt.value ? 'selected' : ''}`}
                onClick={() => updateField('parigiFoto2Piaciuto', opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ParigiItalianSection({ state, photos, updateField, onSavePhoto, onDeletePhoto }: SectionProps) {
  return (
    <div>
      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-badge">ITALIANO • PARIGI</div>
            <h2>Racconto la mia visita</h2>
            <p className="subtitle">Guardo le fotografie e completo le frasi.</p>
          </div>
          <SpeakButton text="Italiano, Parigi. Racconto la mia visita. Guardo le fotografie e completo le frasi." />
        </div>

        <PhotoUploadCard
          photoKey="parigi_preferita"
          title="INCOLLA QUI LA TUA FOTO PREFERITA DI PARIGI"
          photoUrl={photos.parigi_preferita}
          onSavePhoto={onSavePhoto}
          onDeletePhoto={onDeletePhoto}
        />

        <WordBankInput
          label="Sono a..."
          value={state.parigiItSonoA}
          onChange={(v) => updateField('parigiItSonoA', v)}
          suggestions={['Parigi', 'Parigi in Francia']}
        />
        <WordBankInput
          label="Questa fotografia rappresenta..."
          value={state.parigiItRappresenta}
          onChange={(v) => updateField('parigiItRappresenta', v)}
          placeholder="Es. La Torre Eiffel, il fiume Senna..."
        />
        <WordBankInput
          label="Vedo..."
          value={state.parigiItVedo}
          onChange={(v) => updateField('parigiItVedo', v)}
          placeholder="Es. una torre altissima, tante luci..."
        />
        <WordBankInput
          label="La cosa più bella è stata..."
          value={state.parigiItCosaPiuBella}
          onChange={(v) => updateField('parigiItCosaPiuBella', v)}
          suggestions={PARIGI_IT_WORDS}
          appendMode
          multiline
          placeholder="Scrivi o tocca le parole qui sotto..."
        />
      </div>
    </div>
  );
}

const PARIGI_ES_VOCAB = [
  { f: 'torre', it: 'torre' },
  { f: 'río', it: 'fiume' },
  { f: 'puente', it: 'ponte' },
  { f: 'museo', it: 'museo' },
  { f: 'alta', it: 'alta' },
  { f: 'bonita', it: 'bella' },
];

export function ParigiLanguagesSection({ state, updateField }: SectionProps) {
  return (
    <div>
      {/* ENGLISH */}
      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-badge">🇬🇧 ENGLISH • PARIS</div>
            <h2>My trip to Paris</h2>
            <p className="subtitle">Leggi, ripeti e completa.</p>
          </div>
          <SpeakButton text="I am in Paris. This is the Eiffel Tower." lang="en-GB" label="Ascolta EN" />
        </div>

        <p style={{ fontWeight: 700, color: '#2F6F92', fontSize: '1.1rem', marginBottom: 4 }}>I AM IN PARIS.</p>
        <p style={{ fontWeight: 600, marginTop: 0 }}>This is the Eiffel Tower.</p>

        <WordBankInput
          label="It is very..."
          value={state.parigiEnItIsVery}
          onChange={(v) => updateField('parigiEnItIsVery', v)}
          suggestions={['tall', 'beautiful']}
        />
        <WordBankInput
          label="I like..."
          value={state.parigiEnILike}
          onChange={(v) => updateField('parigiEnILike', v)}
          suggestions={['Paris', 'the Eiffel Tower', 'the river', 'the museum']}
        />
        <WordBankInput
          label="My favourite place is..."
          value={state.parigiEnFavouritePlace}
          onChange={(v) => updateField('parigiEnFavouritePlace', v)}
          suggestions={['the Eiffel Tower', 'the museum', 'the bridge']}
        />

        <WordMatchGame
          matched={state.parigiEnMatched}
          onChangeMatched={(next) => updateField('parigiEnMatched', next)}
        />

        <div style={{ marginTop: 18 }}>
          <WordBankInput
            label="Scrivi o copia una frase in inglese:"
            value={state.parigiEnFrase}
            onChange={(v) => updateField('parigiEnFrase', v)}
            suggestions={['I am in Paris.', 'The Eiffel Tower is very tall.', 'I like Paris.']}
            multiline
          />
        </div>
      </div>

      {/* ESPAÑOL */}
      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-badge">🇪🇸 ESPAÑOL • PARÍS</div>
            <h2>Mi viaje a París</h2>
            <p className="subtitle">Leggi, ripeti e completa.</p>
          </div>
          <SpeakButton text="Estoy en París. Esta es la Torre Eiffel." lang="es-ES" label="Ascolta ES" />
        </div>

        <p style={{ fontWeight: 700, color: '#2F6F92', fontSize: '1.1rem', marginBottom: 4 }}>ESTOY EN PARÍS.</p>
        <p style={{ fontWeight: 600, marginTop: 0 }}>Esta es la Torre Eiffel.</p>

        <WordBankInput
          label="Es muy..."
          value={state.parigiEsEsMuy}
          onChange={(v) => updateField('parigiEsEsMuy', v)}
          suggestions={['alta', 'bonita']}
        />
        <WordBankInput
          label="Me gusta..."
          value={state.parigiEsMeGusta}
          onChange={(v) => updateField('parigiEsMeGusta', v)}
          suggestions={['París', 'la Torre Eiffel', 'el río', 'el museo']}
        />
        <WordBankInput
          label="Mi lugar favorito es..."
          value={state.parigiEsLugarFavorito}
          onChange={(v) => updateField('parigiEsLugarFavorito', v)}
          suggestions={['la Torre Eiffel', 'el museo', 'el puente']}
        />

        <h3 style={{ marginTop: 18 }}>Mis palabras (tocca 🔊 per ascoltare)</h3>
        <div className="vocab-grid">
          {PARIGI_ES_VOCAB.map((v) => (
            <div key={v.f} className="vocab-item">
              <div>
                <div className="vocab-foreign">{v.f}</div>
                <div className="vocab-it">{v.it}</div>
              </div>
              <SpeakButton text={v.f} lang="es-ES" label="" small />
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16 }}>
          <WordBankInput
            label="Scrivi o copia una frase in spagnolo:"
            value={state.parigiEsFrase}
            onChange={(v) => updateField('parigiEsFrase', v)}
            suggestions={['Estoy en París.', 'La Torre Eiffel es muy alta.', 'Me gusta París.']}
            multiline
          />
        </div>
      </div>
    </div>
  );
}
