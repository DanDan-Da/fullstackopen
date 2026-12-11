const express = require('express')
const cors = require('cors')
const app = express()
const morgan = require('morgan')
const Person = require('./models/person')

// -
let persons = [
  {
    id: '1',
    name: 'Arto Hellas',
    number: '040-123456',
  },
  {
    id: '2',
    name: 'Ada Lovelace',
    number: '39-44-5323523',
  },
  {
    id: '3',
    name: 'Dan Abramov',
    number: '12-43-234345',
  },
  {
    id: '4',
    name: 'Mary Poppendieck',
    number: '39-23-6423122',
  },
]
// -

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
app.post('/api/persons', (req, res) => {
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
  return person.save().then((savedPerson) => {
    res.json(savedPerson)
    console.log('Person has been added')
  })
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
  Person.findByIdAndUpdate(request.params.id, person, {
    returnDocument: 'after',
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
app.get('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find((person) => person.id === id)

  if (person) {
    response.json(person)
  } else {
    response.status(404).end()
  }
})
// -

// Info page: how many entries there are and when the request was received.
// -
app.get('/info', (request, response) => {
  const receivedAt = new Date()
  response.send(
    `<p>Phonebook has info for ${persons.length} people</p><p>${receivedAt}</p>`
  )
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
