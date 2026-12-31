import { useState } from 'react'
import './App.css'
import { buildBorderRadiusValue, formatBorderRadiusDeclaration } from './lib/borderRadius'
import { CornerControl } from './components/CornerControl'
import { UnitSelector } from './components/UnitSelector'
import { ModeSelector } from './components/ModeSelector'
import { MAX_RADIUS, sanitizeRadius } from './lib/sanitizeRadius'

function App() {
  const [horizontal, setHorizontal] = useState({ topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 });
  const [vertical, setVertical] = useState({ topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 });
  const [unit, setUnit] = useState('px');
  const [warnings, setWarnings] = useState({topLeft: null, topRight: null, bottomRight: null, bottomLeft: null});
  const [mode, setMode] = useState('simple');

  const handleCornerChange = (corner, rawValue) => {
    const { value, warning } = sanitizeRadius(rawValue, unit);

    setHorizontal({ ...horizontal, [corner]: value });
    setWarnings({ ...warnings, [corner]: warning });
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
    setWarnings({ topLeft: null, topRight: null, bottomRight: null, bottomLeft: null });
  }

  const handleModeChange = (nextMode) => {
    setMode(nextMode);

    if (nextMode === 'advanced') {
      setVertical(horizontal);
    }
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
    <main className="App">
      <header className="App-header">
        <h1 className='app-title' translate='no'>Border Radius Previewer</h1>
      </header>

      <section>
        <div style={{ width: 300, height: 200, backgroundColor: 'gold', borderRadius: radiusValue }} />
        <code>{formattedDeclaration}</code>
      </section>

      <section>
        <ModeSelector mode={mode} onChange={handleModeChange} />
        <UnitSelector unit={unit} onChange={handleUnitChange} />
        <CornerControl id="top-left" label="Superior izquierda" value={horizontal.topLeft} onChange={(value) => handleCornerChange('topLeft', value)} warning={warnings.topLeft} max={MAX_RADIUS[unit]} />
        <CornerControl id="top-right" label="Superior derecha" value={horizontal.topRight} onChange={(value) => handleCornerChange('topRight', value)} warning={warnings.topRight} max={MAX_RADIUS[unit]} />
        <CornerControl id="bottom-right" label="Inferior derecha" value={horizontal.bottomRight} onChange={(value) => handleCornerChange('bottomRight', value)} warning={warnings.bottomRight} max={MAX_RADIUS[unit]} />
        <CornerControl id="bottom-left" label="Inferior izquierda" value={horizontal.bottomLeft} onChange={(value) => handleCornerChange('bottomLeft', value)} warning={warnings.bottomLeft} max={MAX_RADIUS[unit]} />
      </section>
    </main>
  )
}

export default App
