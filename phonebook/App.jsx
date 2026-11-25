import { useState } from 'react'

// -
const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 },
  ])
  const [newName, setNewName] = useState('')
  const [newPhoneNumber, setNewPhoneNumber] = useState('')
  const [search, newSearch] = useState('')
  const filteredPerson = persons.filter((person) =>
    person.name.toLowerCase().includes(search.toLowerCase())
  )
  // -

  // -
  // handler for submition for a new name.
  const handleNameChange = (e) => {
    console.log(e.target.value)
    setNewName(e.target.value)
  }
  // -

  // -
  // Handler for the phone numbers
  const handlePhoneChange = (e) => {
    console.log(e.target.value)
    setNewPhoneNumber(e.target.value)
  }
  // -

  // -
  // handle change for filter
  const handleChangePerson = (e) => {
    console.log(e.target.value)
    newSearch(e.target.value)
  }
  // -

  // -
  // Adding the name and phone number to the list together.
  const addPerson = (e) => {
    e.preventDefault()

    // Checks if either field is empty.
    if (newName.trim() === '' || newPhoneNumber.trim() === '') {
      return
    }

    // Checks if the list contains the name which is going to be added
    if (persons.some((person) => person.name === newName)) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    if (persons.some((person) => person.number === newPhoneNumber)) {
      alert(`${newPhoneNumber} already exists!`)
      return
    }

    // Allows digits, an optional leading +, and spaces or hyphens between digits.
    if (!/^\+?\d+(?:[ -]\d+)*$/.test(newPhoneNumber)) {
      alert('Enter a valid phone number')
      return
    }

    setPersons(persons.concat({ name: newName, number: newPhoneNumber }))
    setNewName('')
    setNewPhoneNumber('')
    console.log('New person added')
  }
  // -

  // -
  return (
    <div>
      <h2>Phonebook</h2>
      <form>
        <div>
          filter shown with
          <input
            value={search}
            type="text"
            placeholder="find person."
            onChange={handleChangePerson}
          />
        </div>
      </form>
      <h2>Add new person</h2>
      <form onSubmit={addPerson}>
        <div>
          name:{' '}
          <input
            value={newName}
            type="text"
            placeholder="Add name"
            onChange={handleNameChange}
          />
        </div>
        <div>
          phone number:{' '}
          <input
            value={newPhoneNumber}
            type="tel"
            placeholder="Add phone number"
            onChange={handlePhoneChange}
          />
        </div>
        <div>
          <button style={{ backgroundColor: '#ADD8E6' }} type="submit">
            add
          </button>
        </div>
      </form>
      <h2>Numbers</h2>
      <ul>
        {filteredPerson.map((person) => (
          <li key={person.name}>
            {person.name} {person.number}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
