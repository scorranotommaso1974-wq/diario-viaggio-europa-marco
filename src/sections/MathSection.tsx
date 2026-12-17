import { useState } from 'react';
import { DiaryState } from '../types/diary';
import { NumberLine20 } from '../components/NumberLine20';
import { SpeakButton } from '../components/SpeakButton';

interface MathSectionProps {
  state: DiaryState;
  updateField: <K extends keyof DiaryState>(key: K, value: DiaryState[K]) => void;
}

interface ProblemDef {
  id: 'math1Risposta' | 'math2Risposta' | 'math3Risposta' | 'math4Risposta';
  num: number;
  text: string;
  operation: string;
  startNum: number;
  expected: number;
}

const PROBLEMS: ProblemDef[] = [
  {
    id: 'math1Risposta',
    num: 1,
    text: 'A Brema ho scattato 8 fotografie. A Parigi ne ho scattate 5. Quante fotografie ho scattato in tutto?',
    operation: '8 + 5 =',
    startNum: 8,
    expected: 13,
  },
  {
    id: 'math2Risposta',
    num: 2,
    text: 'Ho scattato 17 fotografie. Ne stampo 9. Quante fotografie restano?',
    operation: '17 − 9 =',
    startNum: 17,
    expected: 8,
  },
  {
    id: 'math3Risposta',
    num: 3,
    text: 'A Brema ho visitato 6 luoghi e a Parigi 7. Quanti luoghi ho visitato?',
    operation: '6 + 7 =',
    startNum: 6,
    expected: 13,
  },
  {
    id: 'math4Risposta',
    num: 4,
    text: 'Nel mio diario ci sono 14 fotografie. Ne regalo 4 alla nonna. Quante me ne restano?',
    operation: '14 − 4 =',
    startNum: 14,
    expected: 10,
  },
];

const DISTANCE_CHOICES = ['Casa – Brema', 'Brema – Parigi', 'Parigi – casa'];

export function MathSection({ state, updateField }: MathSectionProps) {
  const [activeProblem, setActiveProblem] = useState<ProblemDef['id']>('math1Risposta');

  const currentProblemObj = PROBLEMS.find((p) => p.id === activeProblem) || PROBLEMS[0];

  return (
    <div>
      {/* Parte A: Distanze */}
      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-badge">MATEMATICA • IL VIAGGIO IN NUMERI</div>
            <h2>Le distanze del mio viaggio</h2>
            <p className="subtitle">
              La mamma può aiutarmi a leggere il navigatore o a cercare la distanza. Io copio i numeri e li confronto.
            </p>
          </div>
          <SpeakButton text="Matematica, il viaggio in numeri. Raccolgo i numeri con l'aiuto di un adulto." />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12 }}>
          <div className="field-group">
            <label className="field-label">Da casa a Brema (km):</label>
            <input
              type="text"
              inputMode="numeric"
              className="text-input"
              value={state.distCasaBrema}
              onChange={(e) => updateField('distCasaBrema', e.target.value)}
              placeholder="Es. 1200"
            />
          </div>
          <div className="field-group">
            <label className="field-label">Da Brema a Parigi (km):</label>
            <input
              type="text"
              inputMode="numeric"
              className="text-input"
              value={state.distBremaParigi}
              onChange={(e) => updateField('distBremaParigi', e.target.value)}
              placeholder="Es. 750"
            />
          </div>
          <div className="field-group">
            <label className="field-label">Da Parigi a casa (km):</label>
            <input
              type="text"
              inputMode="numeric"
              className="text-input"
              value={state.distParigiCasa}
              onChange={(e) => updateField('distParigiCasa', e.target.value)}
              placeholder="Es. 1100"
            />
          </div>
        </div>

        <div className="field-group">
          <label className="field-label">Quale distanza è più lunga?</label>
          <div className="chips-wrap">
            {DISTANCE_CHOICES.map((choice) => (
              <button
                key={choice}
                type="button"
                className={`chip-btn ${state.distPiuLungaScelta === choice ? 'selected' : ''}`}
                onClick={() => updateField('distPiuLungaScelta', choice)}
              >
                {choice}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
          <div className="field-group">
            <label className="field-label">La distanza più grande è (km):</label>
            <input
              type="text"
              inputMode="numeric"
              className="text-input"
              value={state.distPiuGrande}
              onChange={(e) => updateField('distPiuGrande', e.target.value)}
              placeholder="km"
            />
          </div>
          <div className="field-group">
            <label className="field-label">La distanza più piccola è (km):</label>
            <input
              type="text"
              inputMode="numeric"
              className="text-input"
              value={state.distPiuPiccola}
              onChange={(e) => updateField('distPiuPiccola', e.target.value)}
              placeholder="km"
            />
          </div>
        </div>

        <div className="field-group">
          <label className="field-label">Con l&apos;aiuto della mamma, completo: Brema – Parigi è più lunga di...</label>
          <input
            type="text"
            className="text-input"
            value={state.distBremaParigiPiuLungaDi}
            onChange={(e) => updateField('distBremaParigiPiuLungaDi', e.target.value)}
            placeholder="Scrivi qui..."
          />
        </div>

        <div className="card card-warm" style={{ marginBottom: 0 }}>
          <strong>💡 ATTENZIONE</strong>
          <p style={{ margin: '6px 0 0' }}>
            I chilometri possono essere numeri molto grandi. Non devo fare queste operazioni con la linea del 20: posso solo leggere, copiare e confrontare le distanze.
          </p>
        </div>
      </div>

      {/* Parte B: Piccoli problemi entro il 20 */}
      <div className="card">
        <div className="section-header">
          <div>
            <div className="section-badge">MATEMATICA • LINEA DEL 20</div>
            <h2>Piccoli problemi di viaggio</h2>
            <p className="subtitle">Tocca un problema e usa la Linea del 20 qui sotto per trovare il risultato!</p>
          </div>
          <SpeakButton text="Piccoli problemi di viaggio. Uso la linea del 20 per aiutarmi." />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {PROBLEMS.map((p) => {
            const val = state[p.id];
            const isActive = activeProblem === p.id;
            const isCorrect = val.trim() === String(p.expected);

            return (
              <div
                key={p.id}
                onClick={() => setActiveProblem(p.id)}
                style={{
                  padding: 16,
                  borderRadius: 16,
                  border: isActive ? '2.5px solid #2F6F92' : '1.5px solid #DCE4E8',
                  background: isActive ? '#F3F9FC' : '#FFFFFF',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                  <p style={{ margin: '0 0 10px', fontWeight: 500 }}>
                    <strong>{p.num}.</strong> {p.text}
                  </p>
                  <SpeakButton text={p.text} label="" small />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#2F6F92' }}>
                    {p.operation}
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    className="text-input"
                    style={{ width: 96, textAlign: 'center', fontWeight: 700, fontSize: '1.2rem' }}
                    value={val}
                    onChange={(e) => updateField(p.id, e.target.value)}
                    placeholder="?"
                  />
                  {isCorrect && (
                    <span style={{ color: '#215744', fontWeight: 700, background: '#E7F4EE', padding: '6px 12px', borderRadius: 999 }}>
                      🌟 Bravo! È proprio {p.expected}!
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <NumberLine20
          key={currentProblemObj.id}
          initialStart={currentProblemObj.startNum}
          onSelectResult={(num) => updateField(currentProblemObj.id, String(num))}
        />
      </div>
    </div>
  );
}
