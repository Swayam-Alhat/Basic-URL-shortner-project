import jwt from "jsonwebtoken";

const secret = "sway2904";
export function setUser(user) {
  return jwt.sign(
    {
      _id: user._id,
      email: user.email,
      password: user.password,
    },
    secret
  );
}

export function getUser(token) {
  try {
    if (!token) return null;
    return jwt.verify(token, secret);
  } catch (error) {
    return null;
  }
}
