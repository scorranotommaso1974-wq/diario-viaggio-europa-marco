import { Check } from 'lucide-react';
import { DiaryState, MoodOption, PhotoKey, PhotosMap } from '../types/diary';
import { PhotoUploadCard } from '../components/PhotoUploadCard';
import { SpeakButton } from '../components/SpeakButton';
import { WordBankInput } from '../components/WordBankInput';

interface SectionProps {
  state: DiaryState;
  photos: PhotosMap;
  updateField: <K extends keyof DiaryState>(key: K, value: DiaryState[K]) => void;
  onSavePhoto: (key: PhotoKey, dataUrl: string) => void;
  onDeletePhoto: (key: PhotoKey) => void;
}

const BREMA_CHECKLIST = [
  'Una piazza o un edificio particolare',
  'I Musicanti di Brema (se li trovi)',
  'Una strada, un negozio o un cibo che ti piace',
];

const BREMA_IT_WORDS = ['bello', 'grande', 'antico', 'colorato', 'interessante', 'divertente'];

export function BremaPhotoSection({ state, photos, updateField, onSavePhoto, onDeletePhoto }: SectionProps) {
  function toggleCheck(item: string) {
    const exists = state.bremaChecklist.includes(item);
    updateField(
      'bremaChecklist',
      exists ? state.bremaChecklist.filter((x) => x !== item) : [...state.bremaChecklist, item]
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
            <div className="section-badge">TAPPA 1 • GERMANIA 🇩🇪</div>
            <h2>Alla scoperta di BREMA</h2>
            <p className="subtitle">La mia prima città! Durante la visita, scegli almeno 2 o 3 cose da fotografare.</p>
          </div>
          <SpeakButton text="Tappa 1, Germania. Alla scoperta di Brema, la mia prima città! Scegli 2 o 3 cose da fotografare." />
        </div>

        <div className="checklist-list">
          {BREMA_CHECKLIST.map((item) => {
            const checked = state.bremaChecklist.includes(item);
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
        <h3>📷 FOTOGRAFIA DI BREMA N. 1</h3>
        <PhotoUploadCard
          photoKey="brema_1"
          title="Foto di Brema N. 1"
          photoUrl={photos.brema_1}
          onSavePhoto={onSavePhoto}
          onDeletePhoto={onDeletePhoto}
        />
        <WordBankInput
          label="Che cosa ho fotografato?"
          value={state.bremaFoto1Cosa}
          onChange={(v) => updateField('bremaFoto1Cosa', v)}
          placeholder="Es. I Musicanti di Brema, una piazza..."
        />
        <WordBankInput
          label="Una parola per descriverlo:"
          value={state.bremaFoto1Parola}
          onChange={(v) => updateField('bremaFoto1Parola', v)}
          suggestions={BREMA_IT_WORDS}
        />
      </div>

      <div className="card">
        <h3>📷 FOTOGRAFIA DI BREMA N. 2</h3>
        <PhotoUploadCard
          photoKey="brema_2"
          title="Foto di Brema N. 2"
          photoUrl={photos.brema_2}
          onSavePhoto={onSavePhoto}
          onDeletePhoto={onDeletePhoto}
        />
        <WordBankInput
          label="Che cosa ho fotografato?"
          value={state.bremaFoto2Cosa}
          onChange={(v) => updateField('bremaFoto2Cosa', v)}
          placeholder="Es. Una strada, un edificio..."
        />
        <div className="field-group">
          <label className="field-label">Mi è piaciuto?</label>
          <div className="chips-wrap">
            {moodOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`chip-btn ${state.bremaFoto2Piaciuto === opt.value ? 'selected' : ''}`}
                onClick={() => updateField('bremaFoto2Piaciuto', opt.value)}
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

export function BremaItalianSection({ state, photos, updateField, onSavePhoto, onDeletePhoto }: SectionProps) {
  return (
    <div>
      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-badge">ITALIANO • BREMA</div>
            <h2>Racconto la mia visita</h2>
            <p className="subtitle">Guardo le fotografie e completo le frasi.</p>
          </div>
          <SpeakButton text="Italiano, Brema. Racconto la mia visita. Guardo le fotografie e completo le frasi." />
        </div>

        <PhotoUploadCard
          photoKey="brema_preferita"
          title="INCOLLA QUI LA TUA FOTO PREFERITA DI BREMA"
          photoUrl={photos.brema_preferita}
          onSavePhoto={onSavePhoto}
          onDeletePhoto={onDeletePhoto}
        />

        <WordBankInput
          label="Sono a..."
          value={state.bremaItSonoA}
          onChange={(v) => updateField('bremaItSonoA', v)}
          suggestions={['Brema', 'Brema in Germania']}
        />
        <WordBankInput
          label="Questa fotografia rappresenta..."
          value={state.bremaItRappresenta}
          onChange={(v) => updateField('bremaItRappresenta', v)}
          placeholder="Es. una piazza, i Musicanti di Brema..."
        />
        <WordBankInput
          label="Vedo..."
          value={state.bremaItVedo}
          onChange={(v) => updateField('bremaItVedo', v)}
          placeholder="Es. case colorate, tante persone..."
        />
        <WordBankInput
          label="Mi è piaciuto perché..."
          value={state.bremaItPiaciutoPerche}
          onChange={(v) => updateField('bremaItPiaciutoPerche', v)}
          suggestions={BREMA_IT_WORDS}
          appendMode
          multiline
          placeholder="Scrivi o tocca le parole qui sotto..."
        />
      </div>
    </div>
  );
}

const BREMA_EN_VOCAB = [
  { f: 'city', it: 'città' },
  { f: 'square', it: 'piazza' },
  { f: 'street', it: 'strada' },
  { f: 'museum', it: 'museo' },
  { f: 'beautiful', it: 'bello/a' },
  { f: 'big', it: 'grande' },
];

const BREMA_ES_VOCAB = [
  { f: 'ciudad', it: 'città' },
  { f: 'plaza', it: 'piazza' },
  { f: 'calle', it: 'strada' },
  { f: 'museo', it: 'museo' },
  { f: 'bonita', it: 'bella' },
  { f: 'grande', it: 'grande' },
];

export function BremaLanguagesSection({ state, updateField }: SectionProps) {
  return (
    <div>
      {/* ENGLISH */}
      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-badge">🇬🇧 ENGLISH • BREMEN</div>
            <h2>My trip to Bremen</h2>
            <p className="subtitle">Leggi, ripeti e completa. Puoi toccare o copiare le parole.</p>
          </div>
          <SpeakButton text="My city is Bremen." lang="en-GB" label="Ascolta EN" />
        </div>

        <p style={{ fontWeight: 700, color: '#2F6F92', fontSize: '1.1rem' }}>MY CITY IS BREMEN.</p>

        <WordBankInput
          label="This is a..."
          value={state.bremaEnThisIsA}
          onChange={(v) => updateField('bremaEnThisIsA', v)}
          suggestions={['square', 'museum', 'street']}
        />
        <WordBankInput
          label="It is..."
          value={state.bremaEnItIs}
          onChange={(v) => updateField('bremaEnItIs', v)}
          suggestions={['big', 'beautiful', 'old']}
        />
        <WordBankInput
          label="I like..."
          value={state.bremaEnILike}
          onChange={(v) => updateField('bremaEnILike', v)}
          suggestions={['Bremen', 'the square', 'the museum', 'the street']}
        />

        <h3 style={{ marginTop: 18 }}>My English words (tocca 🔊 per ascoltare)</h3>
        <div className="vocab-grid">
          {BREMA_EN_VOCAB.map((v) => (
            <div key={v.f} className="vocab-item">
              <div>
                <div className="vocab-foreign">{v.f}</div>
                <div className="vocab-it">{v.it}</div>
              </div>
              <SpeakButton text={v.f} lang="en-GB" label="" small />
            </div>
          ))}
        </div>

        <div style={{ marginTop: 16 }}>
          <WordBankInput
            label="Scrivi o copia una frase in inglese:"
            value={state.bremaEnFrase}
            onChange={(v) => updateField('bremaEnFrase', v)}
            suggestions={['My city is Bremen.', 'This is a beautiful square.', 'I like Bremen.']}
            multiline
          />
        </div>
      </div>

      {/* ESPAÑOL */}
      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-badge">🇪🇸 ESPAÑOL • BREMEN</div>
            <h2>Mi viaje a Bremen</h2>
            <p className="subtitle">Leggi, ripeti e completa.</p>
          </div>
          <SpeakButton text="Estoy en Bremen." lang="es-ES" label="Ascolta ES" />
        </div>

        <p style={{ fontWeight: 700, color: '#2F6F92', fontSize: '1.1rem' }}>ESTOY EN BREMEN.</p>

        <WordBankInput
          label="Esta es una..."
          value={state.bremaEsEstaEsUna}
          onChange={(v) => updateField('bremaEsEstaEsUna', v)}
          suggestions={['plaza', 'calle', 'ciudad']}
        />
        <WordBankInput
          label="La ciudad es..."
          value={state.bremaEsLaCiudadEs}
          onChange={(v) => updateField('bremaEsLaCiudadEs', v)}
          suggestions={['bonita', 'grande']}
        />
        <WordBankInput
          label="Me gusta..."
          value={state.bremaEsMeGusta}
          onChange={(v) => updateField('bremaEsMeGusta', v)}
          suggestions={['Bremen', 'la plaza', 'la calle', 'el museo']}
        />

        <h3 style={{ marginTop: 18 }}>Mis palabras en español (tocca 🔊 per ascoltare)</h3>
        <div className="vocab-grid">
          {BREMA_ES_VOCAB.map((v) => (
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
            value={state.bremaEsFrase}
            onChange={(v) => updateField('bremaEsFrase', v)}
            suggestions={['Estoy en Bremen.', 'La ciudad es bonita.', 'Me gusta Bremen.']}
            multiline
          />
        </div>
      </div>
    </div>
  );
}
