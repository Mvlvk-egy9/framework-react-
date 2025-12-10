import { useState } from 'react'
import './App.css'
import About from './components/About/About'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import LayOut from './components/LayOut/LayOut';
import Home from './components/Home/Home'
import Portfolio from './components/Portfolio/Portfolio';
import NotFound from './components/NotFound/NotFound';
import Contact from './components/Contact/Contact';
const m =createBrowserRouter([
  {path:"" , element:<LayOut/> , children:[
    {index:true , element:<Home/>},
    {path:"about" , element:<About/>},
    {path:"portfolio" , element:<Portfolio/>},
    {path:"contact" , element:<Contact/>},
    {path:"*" , element:<NotFound/>}
  ]}
])
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <RouterProvider router={m}/>

    </>
  )
}

export default App
