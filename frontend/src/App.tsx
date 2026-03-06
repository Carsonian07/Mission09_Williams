import teams from './teams.json'
import './App.css'

function Welcome() {
  return (
    <>
      <h1>Welcome to March Maddness</h1>
      <h2>Bellow are the NCAA basketball teams and some info about them:</h2>
      <br/>
    </>
  );
}

function Card({school, name, city, state}: {school: string; name: string; city: string; state: string;}) {
  return (
    <>
      <h2>School Name: {school}</h2>
      <h3>Mascot Name: {name}</h3>
      <h3>Location: {city}, {state}</h3>
      <br/>
    </>
  );
}

function CardList() {
  return (
    <>
      {
        teams.teams.map((singleCard) => (
          <Card {...singleCard} />
        ))
      }
    </>
  )
}

function App() {
  return (
    <>
      <Welcome />
      <CardList />
    </>
  )
}

export default App