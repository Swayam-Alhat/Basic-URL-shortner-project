import { getUser } from "../sessionID/authFunctions.js";

export const checkForAuthentication = (req, res, next) => {
  const token = req.cookies.uid;
  if (!token) {
    req.user = null;
    return next();
  }
  const user = getUser(token);
  req.user = user;
  return next();
};

export const authenticateUser = (req, res, next) => {
  const token = req.cookies.uid;
  if (!token) return res.redirect("/login");
  const user = getUser(token);
  req.user = user;
  return next();
};
