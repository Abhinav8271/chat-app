import { useState, useEffect } from "react";
import {io} from 'socket.io-client'
const socket = io('http://localhost:3000');


function App() {

  function sendMessage() {
  socket.emit('message', { user, message })
}


  const [user, setUser] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

useEffect(() => {
  socket.on('message', (data) => {
    setMessages((prev) => [...prev, data])
  })

  return () => {
    socket.off('message')
  }
}, [])



  return (
    <div>
      <input type="text" onChange={(e) => {setUser(e.target.value)}} />
      <input type="text" onChange={(e) => {setMessage(e.target.value)}} />
      <button onClick={sendMessage}>Send</button>
      {
        messages.map((message, index) => (
          <p key={index}>{message.user} {message.message}</p>
        ))
      }
    </div>
  )
}

export default App
