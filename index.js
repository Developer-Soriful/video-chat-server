const express = require("express");
const { Server } = require("socket.io");
const PORT = process.env.PORT || 8000;
const io = new Server({
  cors: true,
});
const app = express();

app.use(express.json());


// this is for email to socketid mapping 
const emailToSocketMapping = new Map()
// this is for io connection busness logic
io.on("connection", (socket) => {
  socket.on("join-room", (data) => {
    const { roomId, emailId } = data
    console.log("user", emailId, "joined room", roomId)
    emailToSocketMapping.set(emailId, socket.id)
    socket.join(roomId)
    socket.broadcast.to(roomId).emit("user-joined", { emailId })
  });
});

// this is for app running part

// express running
app.listen(PORT, () => {
  console.log(`App running at ${PORT}`);
});
// socket running
io.listen(8001);
