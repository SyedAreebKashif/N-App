const mongoose = require("mongoose");

const dbConn = async () => {
  try {
    (await mongoose.connect(process.env.MONGO_URL),
      console.log("Db conn successfully"));
  } catch (err) {
    console.log("err while db conn", err);
  }
};
module.exports = dbConn;
