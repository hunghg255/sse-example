import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import useSSE from './hooks/external-hooks/useSSE'

function SSE() {
  const [data, setdata] = useState();

  const { readyState, close, reconnect } = useSSE({
    url: "http://localhost:4000/events",
    onMessage: (message) => {
      console.log(message);
    },
    onOpen: (response: Response) => {
      console.log('Connection to server opened.', response)
    }
  })

  return (
    <>
      <div>
    {readyState}
        </div>
      <button onClick={close}>close</button>
      <button onClick={reconnect}>reconnect</button>
    </>
  )
}

function App ()  {
  const [show, setshow] = useState(true);
  return <>
  <button onClick={() => setshow(!show)}>Toggle SSE Component</button>
    {show && <SSE />}
  </>
}

export default App
