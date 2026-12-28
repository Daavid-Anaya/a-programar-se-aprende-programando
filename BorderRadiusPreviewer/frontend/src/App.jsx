import { useState } from 'react'
import {buildBorderRadiusValue, formatBorderRadiusDeclaration } from './lib/borderRadius'
import './App.css'

function App() {
  const [horizontal] = useState({ topLeft: 0, topRight: 0, bottomRight: 0, bottomLeft: 0 });
  const [unit] = useState('px');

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
    </main>
  )
}

export default App
