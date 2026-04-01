function registerSocket(io) {
  io.on("connection", (socket) => {
    socket.on("notify", (payload) => {
      io.emit("notification", payload);
    });
  });
}

module.exports = { registerSocket };
