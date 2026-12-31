export function ModeSelector({ mode, onChange }) {
  return (
    <fieldset>
      <legend>Modo</legend>
      <label>
        <input
          type="radio"
          name="modo"
          value="simple"
          checked={mode === 'simple'}
          onChange={(e) => onChange(e.target.value)}
        />
        Modo simple
      </label>
      <label>
        <input
          type="radio"
          name="modo"
          value="advanced"
          checked={mode === 'advanced'}
          onChange={(e) => onChange(e.target.value)}
        />
        Modo avanzado
      </label>
    </fieldset>
  )
}