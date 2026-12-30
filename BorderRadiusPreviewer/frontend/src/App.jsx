import { useState } from 'react'
import './App.css'
import { buildBorderRadiusValue, formatBorderRadiusDeclaration } from './lib/borderRadius'
import { CornerControl } from './components/CornerControl'
import { sanitizeRadius } from './lib/sanitizeRadius'

function App() {
  const [horizontal, setHorizontal] = useState({ topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 });
  const [unit] = useState('px');

  const handleCornerChange = (corner, rawValue) => {
    const { value } = sanitizeRadius(rawValue, unit);

    setHorizontal({ ...horizontal, [corner]: value });
  }

  const radii = { 
    topLeft: Number(horizontal.topLeft),
    topRight: Number(horizontal.topRight),
    bottomRight: Number(horizontal.bottomRight),
    bottomLeft: Number(horizontal.bottomLeft)
  }
  const radiusValue = buildBorderRadiusValue({ horizontal: radii, unit });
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
        <CornerControl id="top-left" label="Superior izquierda" value={horizontal.topLeft} onChange={(value) => handleCornerChange('topLeft', value)} />
        <CornerControl id="top-right" label="Superior derecha" value={horizontal.topRight} onChange={(value) => handleCornerChange('topRight', value)} />
        <CornerControl id="bottom-right" label="Inferior derecha" value={horizontal.bottomRight} onChange={(value) => handleCornerChange('bottomRight', value)} />
        <CornerControl id="bottom-left" label="Inferior izquierda" value={horizontal.bottomLeft} onChange={(value) => handleCornerChange('bottomLeft', value)} />
      </section>
    </main>
  )
}

export default App
