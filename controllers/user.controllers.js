import User from "../models/user.models.js";
import { v4 as uuidv4 } from "uuid";
import { setUser } from "../sessionID/authFunctions.js";

export const userSignUp = async (req, res) => {
  const { name, email, password } = req.body;
  await User.create({
    name: name,
    email: email,
    password: password,
  });

  return res.redirect("/");
};

export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const selectedDoc = await User.findOne({
      email: email,
      password: password,
    });

    if (!selectedDoc)
      return res.render("login", { error: "Invalid email or password" });

    const token = setUser(selectedDoc);
    res.cookie("uid", token);
    return res.redirect("/");
  } catch (error) {
    return res.render("login", { error: error.message });
  }
};
