import express from "express";
import {
  generateShortUrl,
  getAnalytics,
} from "../controllers/url.controllers.js";

const urlRouter = express.Router();

urlRouter.post("/", generateShortUrl);

urlRouter.get("/analytics/:shortId", getAnalytics);

export default urlRouter;
