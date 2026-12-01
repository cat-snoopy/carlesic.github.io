import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as exercises from './exercise-model.mjs';

const app = express();
app.use(express.json())

await exercises.connect();
const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}...`);
});

/* Creating new exercise */
app.post('/exercises', asyncHandler (async (req, res) => {
    const { name, reps, weight, unit, date } = req.body;

    let valid = true;

    if (typeof name !== 'string' || name === ''){
        valid = false
    }

    if (!Number.isInteger(reps) || reps <= 0) {
        valid = false;
    }

    if (!Number.isInteger(weight) || weight < 0) {
        valid = false;
    }

    if (unit !== 'kgs' && unit !== 'lbs' && unit !== 'miles'){
        valid = false
    }
    
     // validating date if provided
    let checkDate;
    if (date) {
        checkDate = Date.parse(date);
        if (isNaN(checkDate)) {
            valid = false;
        }
    }

    if (valid === false){
        return res.status(400).json({"Error": "Invalid request"});
    }
    else{
        const newExercise = await exercises.createExercise(name, reps, weight, unit, date);
        res.status(201).json(newExercise);
    }    
}))

/* Getting all exercises */
app.get('/exercises', asyncHandler (async (req, res) => {
    const paramExercises = await exercises.getExercises();
    res.status(200).json(paramExercises);
}))

/* Getting a exercise based on id */
app.get('/exercises/:_id', asyncHandler (async (req, res) => {
    const exerciseId = req.params._id;
    const exerciseExists = await exercises.exerciseExists(exerciseId);

    // exercise doesn't exist
    if (exerciseExists === false){
        return res.status(404).json({"Error": "Not found"});
    }

    const exercise = await exercises.getOneExercise(exerciseId);
    res.status(200).json(exercise);
}))

/* Updating users info by id */
app.put('/exercises/:_id', asyncHandler (async (req, res) => {
    const { name, reps, weight, unit, date } = req.body;
    const exerciseId = req.params._id;

    let valid = true;

    if (typeof name !== 'string' || name === ''){
        valid = false
    }

    if (!Number.isInteger(reps) || reps <= 0) {
        valid = false;
    }

    if (!Number.isInteger(weight) || weight < 0) {
        valid = false;
    }

    if (unit !== 'kgs' && unit !== 'lbs' && unit !== 'miles'){
        valid = false
    }
    
     // validating date if provided
    let parsedDate;
    if (date) {
        parsedDate = Date.parse(date);
        if (isNaN(parsedDate)) {
            valid = false;
        }
    }

    if (valid === false){
        return res.status(400).json({"Error": "Invalid request"});
    }
    
    const exerciseExists = await exercises.exerciseExists(exerciseId);

    // exercise doesn't exist
    if (exerciseExists === false){
        return res.status(404).json({"Error": "Not found"});
    }

    // creating filter object for parameters
    const updateParams = { name, reps, weight, unit, date};

    const updatedExercise = await exercises.updateExercise(exerciseId, updateParams);
    res.status(200).json(updatedExercise);
}))


/* Deleting exercise by id */
app.delete('/exercises/:_id', asyncHandler (async (req, res) => {
    const exerciseId = req.params._id;
    const exerciseExists = await exercises.exerciseExists(exerciseId);

    // exercise doesn't exist
    if (exerciseExists === false){
        return res.status(404).json({"Error": "Not found"});
    }

    await exercises.deleteExercise(exerciseId);
    res.status(204).send();
}))


