const Filter = ({ search, handleChangePerson }) => (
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
)

export default Filter
