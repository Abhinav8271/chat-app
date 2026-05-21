const express = require('express')
const http = require('http')
const { Server } = require('socket.io')


const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: "*" }
})
const port = 3000

io.on('connection', (socket) => {
  console.log('a user connected:', socket.id)

  socket.on('message', (data) => {
    io.emit('message', data)
  })

  socket.on('disconnect', () => {
    console.log('user disconnected:', socket.id)
  })
})

server.listen(port, () => {
  console.log(`Example listening on port : ${port}`)
})