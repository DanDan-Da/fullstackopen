import axios from 'axios'
import { useEffect, useState } from 'react'
import Filter from './Filter'
import PersonForm from './PersonForm'
import Persons from './Persons'

const personsUrl = 'http://localhost:3001/persons'

// -
const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newPhoneNumber, setNewPhoneNumber] = useState('')
  const [search, newSearch] = useState('')
  const filteredPerson = persons.filter((person) =>
    person.name.toLowerCase().includes(search.toLowerCase())
  )
  // -

  // -
  // Fetch the initial list from the server once, after the first render.
  useEffect(() => {
    axios.get(personsUrl).then((response) => {
      console.log(response)
      setPersons(response.data)
    })
  }, [])
  // -

  // -
  // handler for submition for a new name.
  const handleNameChange = (e) => {
    setNewName(e.target.value)
  }
  // -

  // -
  // Handler for the phone numbers
  const handlePhoneChange = (e) => {
    setNewPhoneNumber(e.target.value)
  }
  // -

  // -
  // handle change for filter
  const handleChangePerson = (e) => {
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

    // Save to the server first, then show the saved person (which now has an id).
    const newPerson = { name: newName, number: newPhoneNumber }
    axios.post(personsUrl, newPerson).then((response) => {
      setPersons(persons.concat(response.data))
      setNewName('')
      setNewPhoneNumber('')
    })
  }
  // -

  // -
  return (
    <div>
      <h2>Phonebook</h2>
      <Filter search={search} handleChangePerson={handleChangePerson} />
      <h2>Add new person</h2>
      <PersonForm
        addPerson={addPerson}
        newName={newName}
        handleNameChange={handleNameChange}
        newPhoneNumber={newPhoneNumber}
        handlePhoneChange={handlePhoneChange}
      />
      <h2>Numbers</h2>
      <Persons persons={filteredPerson} />
    </div>
  )
}
// -

export default App
