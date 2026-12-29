import { useState } from 'react'
import './App.css'
import {buildBorderRadiusValue, formatBorderRadiusDeclaration } from './lib/borderRadius'
import { CornerControl } from './components/CornerControl'

function App() {
  const [horizontal, setHorizontal] = useState({ topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 });
  const [unit] = useState('px');

  const handleTopLeftChange = (value) => {
    setHorizontal({ ...horizontal, topLeft: value });
  };

  const handleTopRightChange = (value) => {
    setHorizontal({ ...horizontal, topRight: value });
  };

  const handleBottomRightChange = (value) => {
    setHorizontal({ ...horizontal, bottomRight: value });
  };

  const handleBottomLeftChange = (value) => {
    setHorizontal({ ...horizontal, bottomLeft: value });
  };

  const radiusValue = buildBorderRadiusValue({ horizontal, unit });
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
        <CornerControl id="top-left" label="Superior Izquierda" value={horizontal.topLeft} onChange={handleTopLeftChange} />
        <CornerControl id="top-right" label="Superior Derecha" value={horizontal.topRight} onChange={handleTopRightChange} />
        <CornerControl id="bottom-right" label="Inferior Derecha" value={horizontal.bottomRight} onChange={handleBottomRightChange} />
        <CornerControl id="bottom-left" label="Inferior Izquierda" value={horizontal.bottomLeft} onChange={handleBottomLeftChange} />
      </section>
    </main>
  )
}

export default App
