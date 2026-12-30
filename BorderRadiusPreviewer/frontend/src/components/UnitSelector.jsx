export function UnitSelector({ unit, onChange }) {
  return (
    <fieldset>
      <legend>Unidad</legend>
      <label>
        <input
          type="radio"
          name="unidad"
          value="px"
          checked={unit === 'px'}
          onChange={(e) => onChange(e.target.value)}
        />
        px
      </label>
      <label>
        <input
          type="radio"
          name="unidad"
          value="%"
          checked={unit === '%'}
          onChange={(e) => onChange(e.target.value)}
        />
        %
      </label>
    </fieldset>
  )
}