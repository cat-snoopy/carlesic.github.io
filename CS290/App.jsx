import './App.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CreatePage from './pages/CreatePage'
import EditPage from './pages/EditPage'
import RetrievePage from './pages/RetrievePage'
import { useState} from 'react';

function App() {

  const [exerciseToEdit, setExerciseToEdit] = useState({});

  return (
    <div className="app">
      <header>
        <h1>Le Exercise Tracker</h1>
        <p>A tracker to log exercises. Utilizes a Full Stack MERN App.</p>
      </header>
      
      <Router>
        <nav className='navLinks'>
          <Link to="/">Home</Link>
          <Link to="/create">Add Exercise</Link>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<RetrievePage setExerciseToEdit={setExerciseToEdit}/>}></Route>
            <Route path="/edit" element={<EditPage exerciseToEdit={exerciseToEdit} />}></Route>
            <Route path="/create" element={<CreatePage />}></Route>
         </Routes>
        </main>
      </Router>

      <footer>
        <p>&copy; 2026 Catherine Carlesimo </p>
      </footer>
    </div>
  );
}

export default App
