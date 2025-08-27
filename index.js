import express from "express";
import dotenv from "dotenv";
import connectToMongoDB from "./database/connect.js";
import URL from "./models/url.models.js";
import path from "path";
import cookieParser from "cookie-parser";
import {
  checkForAuthentication,
  authenticateUser,
} from "./middlewares/auth.middlewares.js";

import staticRouter from "./routes/static.routes.js";
import urlRouter from "./routes/url.routes.js";
import userRouter from "./routes/user.routes.js";

dotenv.config();

const app = express();
const port = 8000;

// tells express that view engine is ejs
app.set("view engine", "ejs");
// specify where views are located
app.set("views", path.resolve("./views"));

// built in middleware for body data send by client.
app.use(express.json());

// built in middleware to parse form data
app.use(express.urlencoded({ extended: false }));

// installed middleware for cookies
app.use(cookieParser());

// to go for "urlRouter" when any type of reqs occurs on "/url". similar for others.
// also include in-line middlewares (i.e checkAuth,authenti...)
app.use("/url", authenticateUser, urlRouter);
app.use("/", checkForAuthentication, staticRouter);
app.use("/user", userRouter);

app.get("/url/:shortId", async (req, res) => {
  try {
    const shortId = req.params.shortId;

    const updatedDoc = await URL.findOneAndUpdate(
      { shortId: shortId }, // filter

      // update object
      {
        // means we want to push in "visitHistory" array.
        // and we want to push an object. so we specify that object i.e element.
        $push: {
          visitHistory: { timestamp: Date.now() },
        },
      },
      // option object to return updated document.
      { new: true }
    );

    res.redirect(updatedDoc.redirectURL);
  } catch (error) {
    return res.json({ message: "error occured", error: error.message });
  }
});

connectToMongoDB()
  .then(() => {
    app.listen(port, () => console.log(`Server started at port: ${port}`));
  })
  .catch((err) => {
    console.log("Error while connecting to DB", err.message);
  });
