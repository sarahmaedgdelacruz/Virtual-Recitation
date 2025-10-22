const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public')); // serve static files (HTML, CSS, JS)

io.on('connection', (socket) => {
  console.log(`Socket connected: ${socket.id}`);
  io.emit('message', `Socket ID ${socket.id} is present.`);

  socket.on('raiseHand', () => {
    io.emit('message', `Socket ID ${socket.id} raised hand!`);
  });

  socket.on('disconnect', () => {
    io.emit('message', `Socket ID ${socket.id} left.`);
  });
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
