import { nanoid } from "nanoid";
import URL from "../models/url.models.js";

export const generateShortUrl = async (req, res) => {
  try {
    const body = req.body;
    if (!body.url) return res.status(400).json({ error: "Need URL" });

    const shortId = nanoid(8);

    await URL.create({
      shortId: shortId,
      redirectURL: body.url,
      visitHistory: [],
      generatedBy: req.user._id,
    });

    const allDocs = await URL.find({ generated: req.user._id });

    return res.render("home", { id: shortId, urls: allDocs });
  } catch (error) {
    console.log("Error:", error);
    return res.json({ message: "error occured", error: error.message });
  }
};

export const getAnalytics = async (req, res) => {
  try {
    const shortId = req.params.shortId;

    const selectedDoc = await URL.findOne({ shortId: shortId });

    return res.json({
      analytics: selectedDoc.visitHistory,
      totalClicks: selectedDoc.visitHistory.length,
    });
  } catch (error) {
    return res.json({ message: "error occured", error: error.message });
  }
};
