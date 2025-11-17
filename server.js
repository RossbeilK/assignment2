import config from "./config/config.js";
import app from "./server/express.js";
import mongoose from "mongoose";
import User from "./server/models/user.model.js";

mongoose.Promise = global.Promise;

async function ensureAdmin() {
  const admin = await User.findOne({ role: "admin" });
  if (!admin) {
    await User.create({
      name: "Admin",
      email: "admin@example.com",
      password: "Admin@123",
      role: "admin",
    });
    console.log("Seeded default admin: admin@example.com / Admin@123");
  }
}

mongoose
  .connect(config.mongoUri, {

  })
  .then(async () => {
    console.log("Connected to the database!");

    await ensureAdmin();
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });


mongoose.connection.on("error", () => {
  throw new Error(`unable to connect to database: ${config.mongoUri}`);
});

app.get("/", (req, res) => {
  res.json({ message: "Welcome to User application." });
});


app.listen(config.port, (err) => {
  if (err) {
    console.log(err);
  }
  console.info("Server started on port %s.", config.port);
});
