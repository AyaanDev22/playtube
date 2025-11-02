const express = require("express");
const dotenv = require("dotenv");
const { conndb } = require("./config/db");
const cookieParser = require("cookie-parser");
const cors = require("cors");


// Routes
const Auth_Routes = require("./routes/Auth");
const Channel_Routes = require("./routes/Channel");
const Subscriptions_routes = require("./routes/Subscriptions");
const Video_Routes = require("./routes/Video");
const search_routes = require("./routes/Search");


dotenv.config();
const app = express();


// ✅ Middleware
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// ✅ Routes
app.use(Auth_Routes);
app.use(Channel_Routes);
app.use(Subscriptions_routes);
app.use(Video_Routes);
app.use(search_routes)
// ✅ Socket.io logic


// ✅ Start server
const port = process.env.PORT || 5000;
app.listen(port, async () => {
  await conndb();
  console.log(`🚀 Server running on port ${port}`);
});
