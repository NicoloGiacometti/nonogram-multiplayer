const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

const PORT = process.env.PORT || 3000;

// serve i file statici
app.use(express.static("public"));

// gestione socket
io.on("connection", (socket) => {
  console.log("Un giocatore si è connesso");

  socket.on("move", (data) => {
    // invia la mossa a tutti gli altri
    socket.broadcast.emit("move", data);
  });

  socket.on("disconnect", () => {
    console.log("Un giocatore si è disconnesso");
  });
});

http.listen(PORT, () => {
  console.log(`Server avviato sulla porta ${PORT}`);
});
