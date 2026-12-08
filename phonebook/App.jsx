import { useEffect, useState } from 'react'
import Filter from './Filter'
import PersonForm from './PersonForm'
import Persons from './Persons'
import personsService from './services/persons.js'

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
    personsService.getAll().then((personList) => {
      setPersons(personList)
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

    if (persons.some((person) => person.number === newPhoneNumber)) {
      alert(`${newPhoneNumber} already exists!`)
      return
    }

    // Allows digits, an optional leading +, and spaces or hyphens between digits.
    if (!/^\+?\d+(?:[ -]\d+)*$/.test(newPhoneNumber)) {
      alert('Enter a valid phone number')
      return
    }

    // If the name is already listed, offer to replace the old number.
    const existingPerson = persons.find((person) => person.name === newName)
    if (existingPerson) {
      const message = `${newName} is already added to phonebook, replace the old number with a new one?`
      if (!window.confirm(message)) {
        return
      }

      const changedPerson = { ...existingPerson, number: newPhoneNumber }
      personsService
        .update(existingPerson.id, changedPerson)
        .then((updatedPerson) => {
          setPersons(
            persons.map((person) =>
              person.id === updatedPerson.id ? updatedPerson : person
            )
          )
          setNewName('')
          setNewPhoneNumber('')
        })
      return
    }

    // Save to the server first, then show the saved person (which now has an id).
    // First, .create(newPerson) is called.
    // It sends the newPerson object to the server using axios.post().
    // The server saves the person and returns the newly created person,
    // including its ID.

    // response.data extracts the newly created person from the Axios response.
    // The create method returns this data.

    // Then .then() receives the returned person as a parameter called addedPerson.
    // With the arrow function, we add addedPerson to the existing persons useState list
    // using .concat().

    // Finally, setPersons updates the persons list with the new list,
    // which contains all the previous persons and the newly added person.
    //-
    const newPerson = { name: newName, number: newPhoneNumber }
    personsService.create(newPerson).then((addedPerson) => {
      setPersons(persons.concat(addedPerson))
      setNewName('')
      setNewPhoneNumber('')
    })
    //-
  }
  // -

  // -
  // Delete a person after the user confirms, then remove them from the list.
  const deletePerson = (id, name) => {
    if (!window.confirm(`Delete ${name}?`)) {
      return
    }

    personsService.deletePerson(id).then(() => {
      setPersons(persons.filter((person) => person.id !== id))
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
      <Persons persons={filteredPerson} deletePerson={deletePerson} />
    </div>
  )
}
// -

export default App
