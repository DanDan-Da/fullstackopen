import { useState } from 'react'

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleClickGood = () => {
    setGood(good + 1)
    console.log('Good:' + good)
  }

  const handleClickNeutral = () => {
    setNeutral(neutral + 1)
    console.log('Neutral:' + neutral)
  }

  const handleClickBad = () => {
    setBad(bad + 1)
    console.log('bad:' + bad)
  }

  return (
    <div>
      <h1>give feedback</h1>
      <button onClick={handleClickGood}>good</button>
      <button onClick={handleClickNeutral}>neutral</button>
      <button onClick={handleClickBad}>bad</button>

      <h1>statistics</h1>

    </div>
  )
}

export default App
