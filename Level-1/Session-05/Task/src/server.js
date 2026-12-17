require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  // TODO: Connect to the database before starting the server
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running: http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
