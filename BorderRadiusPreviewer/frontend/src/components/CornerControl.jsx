export function CornerControl({ id, label, value, onChange, warning }) {
  const handleBlur = () => {
    if (value === '') {
      onChange('0')
    }
  }
  
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="range"
        min="0"
        max="200"
        value={Number(value)}
        onChange={(e) => onChange(e.target.value)}
      />
      <label htmlFor={`${id}-field`}>{label}, valor</label>
      <input 
        id={`${id}-field`}
        type="text"
        inputMode="numeric"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={handleBlur}
      />
      <p aria-live="polite">{warning}</p>
    </div>
  )
}