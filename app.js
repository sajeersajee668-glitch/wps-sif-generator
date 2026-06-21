const server = require("./backend/server");

if (require.main === module) {
  server.start();
}

module.exports = server;
