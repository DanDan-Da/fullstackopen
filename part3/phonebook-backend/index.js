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

// Generating the id
//-
const generateId = () => {
  return String(Math.floor(Math.random() * 1000000))
}
//-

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

  // Check if name already exists.
  if (persons.find((person) => person.name === addPerson.name)) {
    return res.status(400).json({
      error: 'name must be unique',
    })
  }

  // Create new person.
  const person = {
    id: generateId(),
    name: addPerson.name,
    number: addPerson.number,
  }

  persons = persons.concat(person)

  res.json(person)
})

// Deleting a person
// -
app.delete('/api/persons/:id', (req, res) => {
  const id = req.params.id
  persons = persons.filter((person) => person.id !== id)

  res.status(204).end()
})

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

// Listening to the port 3001 and for render.
// -
const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
// -
