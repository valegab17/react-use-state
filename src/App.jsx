import { useState } from 'react'
import './App.css'
import ListLang from './components/ListLang'
import languages from './assets/languages'



function App() {

  return (
    <>
      <ListLang languages={languages}/>

    </>
  )
}

export default App


