const express = require('express')
const cors = require('cors')
const app = express()
const morgan = require('morgan')
const Person = require('./models/person')

app.use(express.json())
app.use(express.static('dist'))
app.use(cors())

// Custom Morgan token
//-
morgan.token('body', (request) => {
  if (request.method === 'POST') {
    return JSON.stringify(request.body)
  }

  return ''
})

// Morgan logging
app.use(morgan(':method :url :status :response-time ms :body'))
//-

// Display the data
// -
app.get('/api/persons', (request, response) => {
  // {} matches everyone in the database.
  return Person.find({}).then((people) => {
    response.json(people)
  })
})
// -

// Adding a person
// -
app.post('/api/persons', (req, res, next) => {
  const addPerson = req.body
  console.log(addPerson)

  // Check if name is missing.
  if (!addPerson.name) {
    return res.status(400).json({
      error: 'name missing',
    })
  }

  // Check if number is .
  if (!addPerson.number) {
    return res.status(400).json({
      error: 'number missing',
    })
  }

  // Create new person.
  const person = new Person({
    name: addPerson.name,
    number: addPerson.number,
  })

  // Save to the database, then send the saved person back.
  // If the validation fails, next(error) sends the error to the error handler.
  return person
    .save()
    .then((savedPerson) => {
      res.json(savedPerson)
      console.log('Person has been added')
    })
    .catch((error) => next(error))
})

// Deleting a person
// -
app.delete('/api/persons/:id', (req, res, next) => {
  Person.findByIdAndDelete(req.params.id).then(() => {
    res.status(204).end()
  })
    .catch((error) => next(error))
})

// Updating a person's number
// -
app.put('/api/persons/:id', (request, response, next) => {
  const body = request.body

  const person = {
    name: body.name,
    number: body.number,
  }

  // returnDocument: 'after' gives back the updated person, not the old one.
  // runValidators: true is needed because updates skip the schema rules by default.
  Person.findByIdAndUpdate(request.params.id, person, {
    returnDocument: 'after',
    runValidators: true,
  })
    .then((updatedPerson) => {
      if (updatedPerson) {
        response.json(updatedPerson)
      } else {
        response.status(404).end()
      }
    })
    .catch((error) => next(error))
})
// -

// Fetching a single person
// -
app.get('/api/persons/:id', (request, response, next) => {
  Person.findById(request.params.id)
    .then((person) => {
      if (person) {
        response.json(person)
      } else {
        response.status(404).end()
      }
    })
    .catch((error) => next(error))
})
// -

// Info page: how many entries there are and when the request was received.
// -
app.get('/info', (request, response, next) => {
  const receivedAt = new Date()

  // Count the people in the database.
  Person.countDocuments({})
    .then((count) => {
      response.send(
        `<p>Phonebook has info for ${count} people</p><p>${receivedAt}</p>`
      )
    })
    .catch((error) => next(error))
})
// -

// Error handler. It has four parameters, which is how Express knows it handles errors. Recognises it.
// It must come after all the routes or it wont work. 
// -
const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  // The id in the URL is not a valid MongoDB id.
  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  }

  // The name or number breaks a rule in the schema.
  if (error.name === 'ValidationError') {
    return response.status(400).json({ error: error.message })
  }

  // Anything else goes to Express's default error handler.
  next(error)
}

app.use(errorHandler)
// -

// Listening to the port 3001 and for render.
// -
const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
// -
