const http = require('http');
const express = require('express');
const path = require('path')
const app = express();
const server = http.createServer(app);
const {Server} = require('socket.io');
const io = new Server(server);

app.use(express.static(path.resolve('./public')));
app.use('/', (req,res)=>{
    return res.send('./public/index.html');
})

io.on('connection' , (socket)=>{
    socket.on('user-message' ,(message)=>{
        io.emit('message' , message);
    })
})
server.listen(9000, () => console.log('server started at 9000'));


