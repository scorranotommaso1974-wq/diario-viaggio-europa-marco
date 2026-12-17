import { Printer, RotateCcw, X } from 'lucide-react';

interface FamilyModalProps {
  open: boolean;
  onClose: () => void;
  onPrint: () => void;
  onResetAll: () => void;
}

export function FamilyModal({ open, onClose, onPrint, onResetAll }: FamilyModalProps) {
  if (!open) return null;

  function handleResetClick() {
    const ok = window.confirm(
      'Vuoi davvero cancellare tutte le risposte e le foto salvate su questo dispositivo?'
    );
    if (ok) {
      onResetAll();
      onClose();
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2>Per la Famiglia</h2>
          <button type="button" className="btn-ghost" onClick={onClose} aria-label="Chiudi">
            <X size={20} />
          </button>
        </div>

        <p style={{ marginTop: 0 }}>
          <strong>Piccoli suggerimenti per accompagnare Marco</strong>
        </p>
        <p className="subtitle" style={{ marginBottom: 14 }}>
          Questo diario vuole essere un&apos;attività piacevole e leggera, collegata all&apos;esperienza reale del viaggio. Non è necessario completare tutte le pagine.
        </p>

        <ul style={{ paddingLeft: 20, margin: '0 0 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <li>Lasciare a Marco la scelta delle fotografie e dei luoghi da raccontare.</li>
          <li>Aiutarlo a caricare le fotografie e, se necessario, a leggere le consegne.</li>
          <li>Per le lingue, può toccare o copiare le parole e completare le frasi con un modello. Non è richiesta una traduzione autonoma.</li>
          <li>Per le distanze, l&apos;adulto può trovare i chilometri sul navigatore; Marco può copiare i numeri e confrontarli.</li>
          <li>Per le addizioni e sottrazioni entro il 20, Marco può usare la <strong>Linea del 20 interattiva</strong>, oggetti o dita.</li>
          <li>Valorizzare il racconto orale, le scelte e l&apos;impegno, senza correggere ogni errore.</li>
        </ul>

        <div className="card card-soft" style={{ marginBottom: 18 }}>
          <strong>OBIETTIVO</strong>
          <p style={{ margin: '6px 0 0' }}>
            Favorire motivazione, autonomia, comunicazione e fiducia nelle proprie capacità attraverso un&apos;esperienza significativa.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' }}>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              onClose();
              setTimeout(onPrint, 150);
            }}
          >
            <Printer size={18} />
            Stampa / Salva PDF
          </button>

          <button type="button" className="btn-ghost" onClick={handleResetClick}>
            <RotateCcw size={18} />
            Ricomincia da zero
          </button>
        </div>
      </div>
    </div>
  );
}
