import { useState } from 'react'

const Header = ({text}) => <h1>{text}</h1>

const Button = ({text,setValue, value}) =>   
    <button onClick={() => setValue(value + 1)}>{text}</button>

const StatisticLine = ({text, value}) => 
  <>{text} {value}<br/></>

const Statistics = ({title1, value1, title2, value2, title3, value3}) => {

    const total = (value1 + value2 + value3);
    const average = (value1 * 1 + value2 * 0 + value3 * -1)/ total; 
    const positive = ((value1) / total * 100).toFixed(1) + "%";

    if (value1 === 0 && value2 === 0 &&  value3 === 0)
      return <p>No feedback given</p>

    return (
     <table>
      <tbody>
        <tr>
         <td><StatisticLine text={title1} value={value1} /></td>
        </tr>
        <tr>
          <td><StatisticLine text={title2} value={value2} /></td>
        </tr>
        <tr>
          <td><StatisticLine text={title3} value={value3} /></td>
        </tr>
        <tr>
          <td><StatisticLine text={"total"} value={total} /></td>
        </tr>
        <tr>
           <td><StatisticLine text={"average"} value={average} /></td>
        </tr>
        <tr>
          <td><StatisticLine text={"positive"} value={positive} /></td>
        </tr>
       </tbody>
     </table>);
  }

function App() {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <>
      <Header text={"give feedback"} />
      <Button text={"good"} setValue={setGood} value={good} />
      <Button text={"neutral"} setValue={setNeutral} value={neutral} />
      <Button text={"bad"} setValue={setBad} value={bad} />
      <Header text={"Statistics"} />
      <Statistics title1={"good"} value1={good}
                  title2={"neutral"} value2={neutral}
                  title3={"bad"} value3={bad} />
    </>
  )
}

export default App
