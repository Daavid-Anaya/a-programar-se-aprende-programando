export function CornerControl({ id, label, value, onChange, warning, max }) {
  const handleBlur = () => {
    if (value === '') {
      onChange('0')
    }
  }
  
  return (
    <div className='corner-control'>
      <div className='control-row'>
        <label htmlFor={id}>{label}</label>
        <label className='visually-hidden' htmlFor={`${id}-field`}>{label}, valor</label>
        <input 
          className='control-field'
          id={`${id}-field`}
          type="text"
          inputMode="numeric"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={handleBlur}
        />
      </div>

      <input
        className='control-slider'
        id={id}
        type="range"
        min="0"
        max={max}
        value={Number(value)}
        onChange={(e) => onChange(e.target.value)}
      />
      <p className='warning' aria-live="polite">{warning}</p>
    </div>
  )
}