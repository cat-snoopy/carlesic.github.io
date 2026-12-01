import { RiDeleteBinLine } from "react-icons/ri";
import { MdOutlineEdit } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

function ExerciseRow({ exercise, onDelete, setExerciseToEdit }) {
  const navigate = useNavigate()

  const handleEdit = () => {
    setExerciseToEdit(exercise);
    navigate('/edit');
  }

  const handleDelete = async () => {
      onDelete(exercise._id)
  }

  return (
    <tr>
      <td>{exercise.name}</td>
      <td>{exercise.reps}</td>
      <td>{exercise.weight}</td>
      <td>{exercise.unit}</td>
      <td>{exercise.date?.split('T')[0]}</td>
      <td>
        <div className="action-buttons">
          <button
            className="icon-buttons"
            title="Edit Exercise"
            onClick={handleEdit}
          >
            <MdOutlineEdit />
          </button>
          <button
            className="icon-buttons"
            title="Delete Exercise"
            onClick={handleDelete}
          >
            <RiDeleteBinLine />
          </button>
        </div>
      </td>
    </tr>
  )
}

export default ExerciseRow;