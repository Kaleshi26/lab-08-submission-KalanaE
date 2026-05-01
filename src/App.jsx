import Greeting from './Greeting.jsx'
import NavBar from './NavBar.jsx'
import { Routes, Route } from 'react-router-dom'

function About() {
  return <h1>About Page</h1>
}

function Contact() {
  return <h1>Contact Page</h1>
}

function App() {
  return (
    <main>
      <NavBar />
      <section className="page-content">
        <Routes>
          <Route path="/" element={<Greeting />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </section>
    </main>
  )
}

export default App
