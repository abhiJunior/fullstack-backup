import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Counter from './components/Counter'
import Todo from './components/To-do'

function App() {
  return (
    <div> 
      <Routes>
        <Route path='/counter' element={<Counter/>}/>
        <Route path='/todo' element={<Todo/>}/>
      </Routes>
      
    </div>
  )
}

export default App

