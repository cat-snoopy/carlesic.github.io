import { useState, useEffect} from 'react';
import ExerciseTable from '../components/ExerciseTable.jsx'

function RetrievePage({setExerciseToEdit}) {

  const [exercises, setExercises] = useState([]);

  const loadExercises = async () => {
    const response = await fetch('/exercises')
    const data = await response.json();
    setExercises(data)
  }

  useEffect ( () => {
    loadExercises();
  }, []);

  const onDelete = async _id => {
  const response = await fetch(`/exercises/${_id}`, { method: 'DELETE' });
  if (response.status === 204) {
    const getResponse = await fetch('/exercises');
    const exercise = await getResponse.json();
    setExercises(exercise);
  } else {
    console.error(`Failed to delete exercise with id = ${_id}, status code = ${response.status}`)
  }
  }

  return (
      <>
        <h2 className="table-header">All Exercises</h2>
        <ExerciseTable
          exercises={exercises}
          onDelete={onDelete}
          setExerciseToEdit={setExerciseToEdit}
        />
      </>
    )
}
export default RetrievePage;