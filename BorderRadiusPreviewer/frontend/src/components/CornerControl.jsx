export function CornerControl({ id, label, value, onChange }) {
  return (
    <div>
        <label htmlFor={id}>{label}</label>
        <input
            id={id}
            type="range"
            min="0"
            max="200"
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
        />
    </div>
  )
} 