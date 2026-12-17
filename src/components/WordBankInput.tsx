interface WordBankInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  suggestions?: string[];
  placeholder?: string;
  appendMode?: boolean;
  multiline?: boolean;
}

export function WordBankInput({
  label,
  value,
  onChange,
  suggestions = [],
  placeholder = 'Scrivi qui oppure tocca una parola sotto...',
  appendMode = false,
  multiline = false,
}: WordBankInputProps) {
  function handleChipClick(word: string) {
    if (appendMode) {
      const trimmed = value.trim();
      onChange(trimmed ? `${trimmed} ${word}` : word);
    } else {
      onChange(word);
    }
  }

  return (
    <div className="field-group">
      <label className="field-label">{label}</label>
      {multiline ? (
        <textarea
          className="text-area"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <input
          type="text"
          className="text-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
      {suggestions.length > 0 && (
        <div className="chips-wrap">
          {suggestions.map((word) => {
            const isSelected = !appendMode && value.trim().toLowerCase() === word.toLowerCase();
            return (
              <button
                key={word}
                type="button"
                className={`chip-btn ${isSelected ? 'selected-primary' : ''}`}
                onClick={() => handleChipClick(word)}
              >
                {word}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
