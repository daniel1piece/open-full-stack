
const Hello = (props) => {
  return (
    <div>
      <p>Hello {props.name}, you are {props.age} years old.</p>
    </div>
  )
}

const App = () => {
  const name = 'Esquina'
  const age = 28
  return (
    <>
     <h1>Greetings</h1>
     <Hello name='Marlon' age={27 + 5} />
     <Hello name='Mateo' age={33} />
     <Hello name={name} age={age} />
    </>
  )
}

export default App
