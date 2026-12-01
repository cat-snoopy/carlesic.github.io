import { useState} from 'react';
import { useNavigate } from 'react-router-dom';

function EditPage ({ exerciseToEdit}) {
  const [name, setName] = useState(exerciseToEdit.name);
  const [reps, setReps] = useState(exerciseToEdit.reps);
  const [weight, setWeight] = useState(exerciseToEdit.weight);
  const [unit, setUnit] = useState(exerciseToEdit.unit);
  const [date, setDate] = useState(exerciseToEdit.date?.split('T')[0]);

  const navigate = useNavigate();

  const editExercise = async () => {
    const editedExercise = { name, reps: Number(reps), weight: Number(weight), unit, date };
    const response = await fetch(
      `/exercises/${exerciseToEdit._id}`, {
      method: 'PUT',
      headers: {'Content-type': 'application/json'},
      body: JSON.stringify(editedExercise)
      }
  
    );
    if (response.status === 200) {
      alert('Successfully edited exercise');
    } else {
      alert('Failed to edit exercise, status code = ' + response.status)
    }
    navigate('/')
  }
  return (
    <div>
      <h1>Edit Exercise</h1>
      <div className="edit-form">
        <p>
          <label htmlFor="name">Exercise Name</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </p>
        <p>
          <label htmlFor="reps">Reps</label>
          <input
            type="number"
            value={reps}
            onChange={e => setReps(e.target.valueAsNumber)}
          />
        </p>
        <p>
          <label htmlFor="weight">Weight</label>
          <input
            type="number"
            value={weight}
            onChange={e => setWeight(e.target.valueAsNumber)}
          />
        </p>
        <p>
          <label htmlFor="unit">Unit</label>
          <select
            value={unit}
            onChange={e => setUnit(e.target.value)}
          >
            <option value="lbs">lbs</option>
            <option value="kgs">kgs</option>
            <option value="miles">miles</option>
          </select>
        </p>
        <p>
          <label htmlFor="date">Date</label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </p>
        <button onClick={editExercise}>Update</button>
      </div>
    </div>
  )
}

export default EditPage;