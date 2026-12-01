import mongoose from 'mongoose';
import 'dotenv/config';

const EXERCISE_CLASS = 'Exercise';

let connection = undefined;
let Exercise = undefined;

/* This function connects to the MongoDB server. */
async function connect(){
    const maxRetries = 3;
    const retryDelayMs = 2000;
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            await mongoose.connect(process.env.MONGODB_CONNECT_STRING, {
                serverSelectionTimeoutMS: 30000,
                socketTimeoutMS: 45000
            });
            connection = mongoose.connection;
            console.log("Successfully connected to MongoDB using Mongoose!");
            Exercise = createModel();
            return;
        } catch (err) {
            console.log(`MongoDB connection attempt ${attempt} of ${maxRetries} failed: ${err.message}`);
            if (attempt === maxRetries) {
                throw Error(`Could not connect to MongoDB ${err.message}`)
            }
            await new Promise(resolve => setTimeout(resolve, retryDelayMs));
        }
    }
}

/*
Creates exercise model and exercises collection
*/
function createModel(){
    const exerciseSchema = mongoose.Schema({
        name: {type: String, required: true},
        reps: {type: Number, required: true},
        weight: {type: Number, required: true},
        unit: {type: String, required: true},
        date: {type: Date, required: true, default: Date.now},

    }, {collection: 'exercises'});
    return mongoose.model(EXERCISE_CLASS, exerciseSchema)
}

/*
Creates a new exercise
*/
async function createExercise(name, reps, weight, unit, date){
    const exerciseInfo = {name, reps, weight, unit, date: date || Date.now()};

    const exercise = new Exercise(exerciseInfo);
    return await exercise.save();

}

/*
Finds all exercises
*/
async function getExercises(){
    const allExercises = await Exercise.find({});
    return allExercises;
}

/*
Determining if exercise exists based on id
*/
async function exerciseExists(exerciseId){
    const exists = await Exercise.findById(exerciseId);
    if (exists === null){
        return false;
    }
    else {
        return true;
    } 
}

/*
Returning one exercise based on id
*/
async function getOneExercise(exerciseId){
    const oneExercise = await Exercise.findById(exerciseId);
    return oneExercise;
}

/*
Updating exercise info based on id
*/
async function updateExercise(exerciseId, updateParams){
    const update = await Exercise.findByIdAndUpdate(exerciseId, updateParams, 
        {new : true})
    return update;
}

/*
Deleting exercise based on id
*/
async function deleteExercise(exerciseId){
    return await Exercise.findByIdAndDelete(exerciseId);
}

export { connect, createExercise, getExercises, exerciseExists, getOneExercise, 
    updateExercise, deleteExercise };

