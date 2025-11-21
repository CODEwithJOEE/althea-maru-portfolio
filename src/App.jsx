// src/App.jsx
import { useState } from 'react'
import './index.css'
import './App.css'

import Header from './components/Header'
import Home from './sections/Home'
import About from './sections/About'
import Contact from './sections/Contact'
import Footer from './components/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  const renderSection = () => {
    switch (activeSection) {
      case 'about':
        return <About />
      case 'contact':
        return <Contact />
      default:
        // Only Home needs the navigation function
        return <Home onChangeSection={setActiveSection} />
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-50">
      <Header
        activeSection={activeSection}
        onChangeSection={setActiveSection}
      />

      <main className="flex-1">{renderSection()}</main>

      <Footer />
    </div>
  )
}

export default App
