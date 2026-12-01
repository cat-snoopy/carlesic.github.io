import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function CreatePage() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [reps, setReps] = useState('')
  const [weight, setWeight] = useState('')
  const [unit, setUnit] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const newExercise = { name, reps: Number(reps), weight: Number(weight), unit, date };
    const response = await fetch('/exercises', {
      method: 'POST',
      body: JSON.stringify(newExercise),
      headers: { 'Content-Type': 'application/json'}
    });

    if (response.status === 201) {
      alert("Successfully added the exercise.")
      navigate('/')
    } else {
      alert(`Failed to add exercise, status code = ${response.status}`);
      navigate('/')
    }
  }

  return (
    <>
      <h2 className="form-title">Add Exercise</h2>
      <div className="exercise-form">
        <form onSubmit={handleSubmit}>
          <p>
            <label htmlFor="name">Exercise Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Deadlift"
            />
          </p>

          <p>
            <label htmlFor="reps">Reps</label>
            <input
              type="number"
              required
              min="1"
              value={reps}
              onChange={(e) => setReps(e.target.valueAsNumber)}
              placeholder="e.g. 5"
            />
          </p>

          <p>
            <label htmlFor="weight">Weight</label>
            <input
              type="number"
              required
              min="0"
              value={weight}
              onChange={(e) => setWeight(e.target.valueAsNumber)}
              placeholder="e.g. 100"
            />
          </p>

          <p>
            <label htmlFor="unit">Unit</label>
            <select
              required
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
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
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </p>

          <button type="submit">
            Save
          </button>
        </form>
      </div>
    </>
  )
}

export default CreatePage;