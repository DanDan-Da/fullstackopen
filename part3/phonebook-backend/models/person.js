// -
// All the database code lives in this file.
const mongoose = require('mongoose')
// -

// -
// The connection string comes from an environment variable, so the password is not saved in this file.
const url = process.env.MONGODB_URI

// The connection stays open, because the server needs it for every request.
mongoose
  .connect(url, { family: 4 })
  .then(() => {
    console.log('connected to MongoDB')
  })
  .catch((error) => {
    console.log('error connecting to MongoDB:', error.message)
  })
// -

// -
// The schema is the shape of one person.
// Mongoose checks these rules before saving. If one fails, it gives a ValidationError.
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    minLength: 3,
    required: true,
  },
  number: String,
})

// Change how a person looks when sent as JSON:
// the frontend expects `id`, but MongoDB stores it as `_id`. `__v` is not needed.
personSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  },
})
// -

// -
// Export the model so index.js can use it.
module.exports = mongoose.model('Person', personSchema)
// -
