
import './App.css'
import About from "./components/About.jsx"
import Contact from "./components/Contact.jsx"
import Home from "./components/Home.jsx"
import Service from "./components/Service.jsx"
import {Routes,Route,Link}from 'react-router-dom'



function App() {
  
  return (
    <>
    <nav className='navbar'>
      <Link to='/'>Home</Link>
      <Link to='/about'>About</Link>
      <Link to='/contact'>Contact</Link>
      <Link to='/service'>Service</Link>
    </nav>
    
    
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/about' element={<About />}/>
      <Route path='/contact' element={<Contact />}/>
      <Route path='/service' element={<Service />}/>
    </Routes>
    
    
    
    </>
 
  )
}

export default App
