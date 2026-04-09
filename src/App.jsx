import { useState } from "react";

function App() {
  const [time_, setTime_] = useState('Santos')
  let time = 'Santos'

  function mudarTime() {
    setTime_('Flamengo')
    time = 'Flamengo'
    alert(time)
  }
  
  return (
    <div>
      <h1>Meu time é: {time_} </h1>
      <button onClick={mudarTime}> Mudar de Time</button>
    </div>
  )
}

export default App;