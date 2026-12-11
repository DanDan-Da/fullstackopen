// -
// Load Mongoose, the library used to talk to MongoDB.
const mongoose = require('mongoose')
// -

// -
// Read what was typed after `node mongo.js`.
// The first two items in process.argv are node and the file path, so ours start at 2.
const password = process.argv[2]
const name = process.argv[3]
const phoneNumber = process.argv[4]
// -

// -
// Address of the database. The password comes from the command line, so it is not saved in this file.
const url = `mongodb+srv://danielmohseni77_db_user:${password}@fullstackopen-cluster.hu45nah.mongodb.net/phonebook?retryWrites=true&w=majority`
// -

// -
// The schema is the shape of one person.
const personSchema = new mongoose.Schema( {
  name: String,
  number: String
})
// The model is used to save and find people. Mongoose names the collection "people".
const Person = mongoose.model('Person', personSchema)

// Create a new person from the model, using the name and number from the command line.
const person = new Person({
  name: name,
  number: phoneNumber,
})
// -

// -
// Connect to the database, then either list everyone or save a new person.
// The connection is closed inside .then, so it only closes after the work is done.
// family: 4 means connect using IPv4.
mongoose
  .connect(url, { family: 4 })
  .then(() => {
    // Length 3 means only the password was given: node, mongo.js, password.
    if (process.argv.length === 3) {
      // {} matches everyone in the collection.
      return Person.find({}).then((persons) => {
        console.log('phonebook:')
        persons.forEach((person) => {
          console.log(`${person.name} ${person.number}`)
        })
        mongoose.connection.close()
      })
    } else { // SAves the person.
      return person.save().then(() => {
        console.log(`added ${name} number ${phoneNumber} to phonebook`)
        mongoose.connection.close()
      })
    }
  }) // Cathcing the error.
  .catch((error) => {
    console.log('something went wrong:', error.message)
    mongoose.connection.close()
  })
// -
