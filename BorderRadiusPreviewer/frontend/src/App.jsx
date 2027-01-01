import { useState } from 'react'
import './App.css'
import { buildBorderRadiusValue, formatBorderRadiusDeclaration } from './lib/borderRadius'
import { CornerControl } from './components/CornerControl'
import { UnitSelector } from './components/UnitSelector'
import { ModeSelector } from './components/ModeSelector'
import { CodeOutput } from './components/CodeOutput'
import { MAX_RADIUS, sanitizeRadius } from './lib/sanitizeRadius'

const INITIAL_RADII = { topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 }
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

          <CornerControl id="top-left" label={mode === 'advanced' ? 'Superior izquierda, radio horizontal' : 'Superior izquierda'} value={horizontal.topLeft} onChange={(value) => handleCornerChange('topLeft', value)} warning={warnings.topLeft} max={MAX_RADIUS[unit]} />
          {mode === 'advanced' && (
            <CornerControl
              id="top-left-vertical"
              label="Superior izquierda, radio vertical"
              value={vertical.topLeft}
              onChange={(value) => handleVerticalChange('topLeft', value)}
              warning={verticalWarnings.topLeft}
              max={MAX_RADIUS[unit]}
            />
          )}
          <CornerControl id="top-right" label={mode === 'advanced' ? 'Superior derecha, radio horizontal' : 'Superior derecha'} value={horizontal.topRight} onChange={(value) => handleCornerChange('topRight', value)} warning={warnings.topRight} max={MAX_RADIUS[unit]} />
          {mode === 'advanced' && (
            <CornerControl
              id="top-right-vertical"
              label="Superior derecha, radio vertical"
              value={vertical.topRight}
              onChange={(value) => handleVerticalChange('topRight', value)}
              warning={verticalWarnings.topRight}
              max={MAX_RADIUS[unit]}
            />
          )}
          <CornerControl id="bottom-right" label={mode === 'advanced' ? 'Inferior derecha, radio horizontal' : 'Inferior derecha'} value={horizontal.bottomRight} onChange={(value) => handleCornerChange('bottomRight', value)} warning={warnings.bottomRight} max={MAX_RADIUS[unit]} />
          {mode === 'advanced' && (
            <CornerControl
              id="bottom-right-vertical"
              label="Inferior derecha, radio vertical"
              value={vertical.bottomRight}
              onChange={(value) => handleVerticalChange('bottomRight', value)}
              warning={verticalWarnings.bottomRight}
              max={MAX_RADIUS[unit]}
            />
          )}
          <CornerControl id="bottom-left" label={mode === 'advanced' ? 'Inferior izquierda, radio horizontal' : 'Inferior izquierda'} value={horizontal.bottomLeft} onChange={(value) => handleCornerChange('bottomLeft', value)} warning={warnings.bottomLeft} max={MAX_RADIUS[unit]} />
          {mode === 'advanced' && (
            <CornerControl
              id="bottom-left-vertical"
              label="Inferior izquierda, radio vertical"
              value={vertical.bottomLeft}
              onChange={(value) => handleVerticalChange('bottomLeft', value)}
              warning={verticalWarnings.bottomLeft}
              max={MAX_RADIUS[unit]}
            />
          )}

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
