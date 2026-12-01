import ExerciseRow from './ExerciseRow';
import React from 'react';

function ExerciseTable({ exercises, onDelete, setExerciseToEdit }) {
  return (
    <div className="exercise-table">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Reps</th>
            <th>Weight</th>
            <th>Unit</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {exercises.map((exercise) => (
            <ExerciseRow
              key={exercise._id}
              exercise={exercise}
              onDelete={onDelete}
              setExerciseToEdit={setExerciseToEdit}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExerciseTable;

