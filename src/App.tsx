import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, HeartHandshake, Printer } from 'lucide-react';
import {
  DIARY_STEPS,
  DiaryState,
  INITIAL_DIARY_STATE,
  PhotoKey,
  PhotosMap,
} from './types/diary';
import {
  clearAllData,
  deletePhoto,
  loadAllPhotos,
  loadDiaryState,
  saveDiaryState,
  savePhoto,
} from './utils/storage';
import { FamilyModal } from './components/FamilyModal';
import { BearTutor } from './components/BearTutor';
import { CoverSection, PrepSection } from './sections/CoverAndPrepSections';
import {
  BremaItalianSection,
  BremaLanguagesSection,
  BremaPhotoSection,
} from './sections/BremaSections';
import {
  ParigiItalianSection,
  ParigiLanguagesSection,
  ParigiPhotoSection,
} from './sections/ParigiSections';
import { MathSection } from './sections/MathSection';
import { MissionAndMemorySection } from './sections/MissionAndMemorySection';
import { PrintDiaryView } from './sections/PrintDiaryView';

export function App() {
  const [step, setStep] = useState<number>(0);
  const [state, setState] = useState<DiaryState>(() => loadDiaryState());
  const [photos, setPhotos] = useState<PhotosMap>({});
  const [familyOpen, setFamilyOpen] = useState(false);

  useEffect(() => {
    loadAllPhotos().then(setPhotos);
  }, []);

  useEffect(() => {
    saveDiaryState(state);
  }, [state]);

  function updateField<K extends keyof DiaryState>(key: K, value: DiaryState[K]) {
    setState((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSavePhoto(key: PhotoKey, dataUrl: string) {
    setPhotos((prev) => ({ ...prev, [key]: dataUrl }));
    await savePhoto(key, dataUrl);
  }

  async function handleDeletePhoto(key: PhotoKey) {
    setPhotos((prev) => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
    await deletePhoto(key);
  }

  async function handleResetAll() {
    await clearAllData();
    setState(INITIAL_DIARY_STATE);
    setPhotos({});
    setStep(0);
  }

  function goToStep(nextStep: number) {
    setStep(nextStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handlePrint() {
    window.print();
  }

  const commonProps = {
    state,
    photos,
    updateField,
    onSavePhoto: handleSavePhoto,
    onDeletePhoto: handleDeletePhoto,
  };

  return (
    <>
      <div className="app-shell no-print">
        <header className="top-header">
          <div className="top-bar-row">
            <div className="app-brand">
              <span>🌍</span>
              <span>Diario Europa</span>
            </div>
            <div className="header-actions">
              <button
                type="button"
                className="btn-ghost"
                onClick={handlePrint}
                title="Stampa o salva in PDF"
              >
                <Printer size={16} />
                <span>PDF</span>
              </button>
              <button
                type="button"
                className="btn-ghost"
                onClick={() => setFamilyOpen(true)}
              >
                <HeartHandshake size={16} />
                <span>Famiglia</span>
              </button>
            </div>
          </div>

          <nav className="steps-strip" aria-label="Tappe del diario">
            {DIARY_STEPS.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`step-pill ${step === s.id ? 'active' : ''}`}
                onClick={() => goToStep(s.id)}
              >
                <span>{s.emoji}</span>
                <span>{s.shortTitle}</span>
              </button>
            ))}
          </nav>
        </header>

        <BearTutor step={step} nome={state.nome} />

        <main>
          {step === 0 && <CoverSection {...commonProps} />}
          {step === 1 && <PrepSection {...commonProps} />}
          {step === 2 && <BremaPhotoSection {...commonProps} />}
          {step === 3 && <BremaItalianSection {...commonProps} />}
          {step === 4 && <BremaLanguagesSection {...commonProps} />}
          {step === 5 && <ParigiPhotoSection {...commonProps} />}
          {step === 6 && <ParigiItalianSection {...commonProps} />}
          {step === 7 && <ParigiLanguagesSection {...commonProps} />}
          {step === 8 && <MathSection state={state} updateField={updateField} />}
          {step === 9 && <MissionAndMemorySection {...commonProps} onPrint={handlePrint} />}
        </main>
      </div>

      <nav className="bottom-nav no-print" aria-label="Navigazione pagine">
        <div className="bottom-nav-inner">
          <button
            type="button"
            className="btn-ghost"
            onClick={() => goToStep(Math.max(0, step - 1))}
            disabled={step === 0}
            style={{ opacity: step === 0 ? 0.45 : 1 }}
          >
            <ChevronLeft size={20} />
            Indietro
          </button>

          <span className="step-counter">
            Tappa {step + 1} di {DIARY_STEPS.length}
          </span>

          <button
            type="button"
            className="btn-primary"
            onClick={() => goToStep(Math.min(DIARY_STEPS.length - 1, step + 1))}
            disabled={step === DIARY_STEPS.length - 1}
            style={{ opacity: step === DIARY_STEPS.length - 1 ? 0.45 : 1 }}
          >
            Avanti
            <ChevronRight size={20} />
          </button>
        </div>
      </nav>

      <FamilyModal
        open={familyOpen}
        onClose={() => setFamilyOpen(false)}
        onPrint={handlePrint}
        onResetAll={handleResetAll}
      />

      <PrintDiaryView state={state} photos={photos} />
    </>
  );
}

export default App;
