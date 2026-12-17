import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';

interface NumberLine20Props {
  initialStart?: number;
  onSelectResult?: (num: number) => void;
}

export function NumberLine20({ initialStart = 0, onSelectResult }: NumberLine20Props) {
  const [startNum, setStartNum] = useState<number>(initialStart);
  const [current, setCurrent] = useState<number>(initialStart);
  const [hops, setHops] = useState<number>(0);

  const numbers = Array.from({ length: 21 }, (_, i) => i);

  function handlePickStart(n: number) {
    setStartNum(n);
    setCurrent(n);
    setHops(0);
  }

  function stepForward() {
    if (current < 20) {
      setCurrent(current + 1);
      setHops(hops + 1);
    }
  }

  function stepBackward() {
    if (current > 0) {
      setCurrent(current - 1);
      setHops(hops - 1);
    }
  }

  function reset() {
    setCurrent(startNum);
    setHops(0);
  }

  const minVisited = Math.min(startNum, current);
  const maxVisited = Math.max(startNum, current);

  return (
    <div className="number-line-wrap">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <strong>🛤️ La linea del 20 interattiva</strong>
        <span style={{ fontSize: '0.92rem', color: '#556773' }}>
          Partenza: <strong>{startNum}</strong> • Salti: <strong>{hops >= 0 ? `+${hops}` : hops}</strong> • Arrivo: <strong>{current}</strong>
        </span>
      </div>

      <p className="subtitle" style={{ fontSize: '0.9rem', marginTop: 4 }}>
        Tocca il primo numero, poi usa i pulsanti per fare piccoli salti avanti o indietro.
      </p>

      <div className="nl-numbers">
        {numbers.map((n) => {
          const isCurrent = n === current;
          const isStart = n === startNum && !isCurrent;
          const isVisited = !isCurrent && !isStart && n >= minVisited && n <= maxVisited && hops !== 0;
          return (
            <button
              key={n}
              type="button"
              className={`nl-num ${isCurrent ? 'current' : isStart ? 'start' : isVisited ? 'visited' : ''}`}
              onClick={() => handlePickStart(n)}
              aria-label={`Numero ${n}`}
            >
              {n}
            </button>
          );
        })}
      </div>

      <div className="nl-controls">
        <button type="button" className="btn-ghost" onClick={stepBackward} disabled={current <= 0}>
          <ArrowLeft size={18} />
          -1 indietro
        </button>
        <button type="button" className="btn-primary" onClick={stepForward} disabled={current >= 20}>
          +1 avanti
          <ArrowRight size={18} />
        </button>
        <button type="button" className="btn-ghost" onClick={reset}>
          <RotateCcw size={18} />
          Riparti
        </button>
        {onSelectResult && (
          <button
            type="button"
            className="btn-sage"
            onClick={() => onSelectResult(current)}
          >
            Usa {current} come risposta
          </button>
        )}
      </div>
    </div>
  );
}
