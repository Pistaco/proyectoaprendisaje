import {useEffect, useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import styled from "styled-components";

import './App.css'
import "./cajas.css"


function App() {
  const [count, setCount] = useState(0)


  useEffect(() => {console.log(count)}, [count])

  return (
    <>
        <div className="Titulo">

            <div className="Bienvenidosalacasa" onClick={() => setCount(count + 1)}>
                <h1>HOLA</h1>
            </div>
            <p>ADIOS</p>
            <div className="hola">
                aaaaaaaaaaaa
            </div>
        </div>
    </>
  )
}

export default App
