import { useState } from 'react'
import './App.css'
import { buildBorderRadiusValue, formatBorderRadiusDeclaration } from './lib/borderRadius'
import { CornerControl } from './components/CornerControl'
import { UnitSelector } from './components/UnitSelector'
import { ModeSelector } from './components/ModeSelector'
import { CodeOutput } from './components/CodeOutput'
import { MAX_RADIUS, sanitizeRadius } from './lib/sanitizeRadius'

const INITIAL_RADII = { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 }
const CORNER_LABELS = { topLeft: 'Superior izquierda', topRight: 'Superior derecha', bottomRight: 'Inferior derecha', bottomLeft: 'Inferior izquierda' }
const SIMPLE_ORDER = ['topLeft', 'topRight', 'bottomRight', 'bottomLeft']
const ADVANCED_ORDER = ['topLeft', 'topRight', 'bottomLeft', 'bottomRight']
const NO_WARNINGS = { topLeft: null, topRight: null, bottomRight: null, bottomLeft: null }

function App() {
  const [horizontal, setHorizontal] = useState(INITIAL_RADII);
  const [vertical, setVertical] = useState(INITIAL_RADII);
  const [unit, setUnit] = useState('px');
  const [warnings, setWarnings] = useState(NO_WARNINGS);
  const [verticalWarnings, setVerticalWarnings] = useState(NO_WARNINGS);
  const [mode, setMode] = useState('simple');

  const handleCornerChange = (corner, rawValue) => {
    const { value, warning } = sanitizeRadius(rawValue, unit);

    setHorizontal({ ...horizontal, [corner]: value });
    setWarnings({ ...warnings, [corner]: warning });
  }

  const handleVerticalChange = (corner, rawValue) => {
    const { value, warning } = sanitizeRadius(rawValue, unit);

    setVertical({ ...vertical, [corner]: value });
    setVerticalWarnings({ ...verticalWarnings, [corner]: warning });
  }

  const handleUnitChange = (nextUnit) => {
    const max = MAX_RADIUS[nextUnit];

    setUnit(nextUnit);
    setHorizontal({
      topLeft: Math.min(horizontal.topLeft, max),
      topRight: Math.min(horizontal.topRight, max),
      bottomRight: Math.min(horizontal.bottomRight, max),
      bottomLeft: Math.min(horizontal.bottomLeft, max)
    })
    setWarnings(NO_WARNINGS);
    
    setVertical({
      topLeft: Math.min(vertical.topLeft, max),
      topRight: Math.min(vertical.topRight, max),
      bottomRight: Math.min(vertical.bottomRight, max),
      bottomLeft: Math.min(vertical.bottomLeft, max)
    })
    setVerticalWarnings(NO_WARNINGS);
  }

  const handleModeChange = (nextMode) => {
    setMode(nextMode);

    if (nextMode === 'advanced') {
      setVertical(horizontal);
      setVerticalWarnings(NO_WARNINGS);
    }
  }

  const handleReset = () => {
    setHorizontal(INITIAL_RADII);
    setVertical(INITIAL_RADII);
    setWarnings(NO_WARNINGS);
    setVerticalWarnings(NO_WARNINGS);
    setUnit('px');
    setMode('simple')
  }

  const radii = { 
    topLeft: Number(horizontal.topLeft),
    topRight: Number(horizontal.topRight),
    bottomRight: Number(horizontal.bottomRight),
    bottomLeft: Number(horizontal.bottomLeft)
  }

  const verticalRadii = { 
    topLeft: Number(vertical.topLeft),
    topRight: Number(vertical.topRight),
    bottomRight: Number(vertical.bottomRight),
    bottomLeft: Number(vertical.bottomLeft)
  }
  
  const radiusValue = buildBorderRadiusValue({ horizontal: radii, vertical: mode === 'advanced' ? verticalRadii : undefined, unit });
  const formattedDeclaration = formatBorderRadiusDeclaration(radiusValue);
  const corners = mode === 'advanced' ? ADVANCED_ORDER : SIMPLE_ORDER

  return (
    <main className="app">
      <header className="app-header">
        <h1 className='app-title' translate='no'>Border Radius Previewer</h1>
        <button type='button' onClick={handleReset}>Restablecer</button>
      </header>

      <div className='workbench'>
        <section className='controls'>
          <ModeSelector mode={mode} onChange={handleModeChange} />
          <UnitSelector unit={unit} onChange={handleUnitChange} />

          <div className='corners'>
            {corners.map((corner) => (
              <div className='corner-card' key={corner}>
                <CornerControl
                  id={corner}
                  label={mode === 'advanced' ? `${CORNER_LABELS[corner]}, radio horizontal` : CORNER_LABELS[corner]}
                  value={horizontal[corner]}
                  onChange={(value) => handleCornerChange(corner, value)}
                  warning={warnings[corner]}
                  max={MAX_RADIUS[unit]}
                />
                {mode === 'advanced' && (
                  <CornerControl
                    id={`${corner}-vertical`}
                    label={`${CORNER_LABELS[corner]}, radio vertical`}
                    value={vertical[corner]}
                    onChange={(value) => handleVerticalChange(corner, value)}
                    warning={verticalWarnings[corner]}
                    max={MAX_RADIUS[unit]}
                  />
                )}
              </div>
            ))}
          </div>

          <CodeOutput declaration={formattedDeclaration} />
        </section>
        
        <section className='preview'>
          <div className='preview-labels'>
            <span>Vista previa en vivo</span>
            <span>300 × 200 px</span>
          </div>

          <div className='preview-box' style={{ borderRadius: radiusValue }} />
        </section>
      </div>

    </main>
  )
}

export default App
