let http = require("http");
let express = require("express");
let { Server } = require("socket.io");

let app = express();

let PORT = "4000";
// app.use(express.json())
let server = http.createServer(app);

let io = new Server(server, {
  cors: {
    origin: "*",
  },
});

let ROOM = "group";
io.on("connect", (socket) => {
  console.log("connnected usser", socket.id);
  socket.on("send-user", async (ussername) => {
    console.log(ussername);
    await socket.join(ROOM);
    socket.to(ROOM).emit("connect-ussername", ussername);
  });
  socket.on("send-massage", (massage) => {
    console.log(massage);
    io.to(ROOM).emit("recived-massage", massage);
  });
  socket.on("typing", (ussername) => {
    // console.log(ussername + " is typing");
    socket.to(ROOM).emit("typing-show", ussername);
  });
  socket.on("remove-typing", (ussername) => {
    socket.to(ROOM).emit("remove", ussername);
  });
});

app.get("/", (req, res) => {
  res.send("home page");
});

server.listen(PORT, () => {
  console.log("server started");
});
