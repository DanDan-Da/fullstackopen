const PersonForm = ({
  addPerson,
  newName,
  handleNameChange,
  newPhoneNumber,
  handlePhoneChange,
}) => (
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
)

export default PersonForm
