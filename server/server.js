const dns = require("dns");
require("dotenv").config();

if (process.env.VERCEL !== "1") {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

const app = require("./src/app");
const dbConn = require("./src/config/db");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await dbConn();
    app.listen(PORT, () => {
      console.log(`app is running on ${PORT}`);
    });
  } catch (err) {
    console.log("error", err);
  }
};

if (require.main === module) {
  startServer();
}

module.exports = app;
