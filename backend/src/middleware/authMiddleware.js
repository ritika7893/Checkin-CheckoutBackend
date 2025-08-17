import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {
  const authHeader = req.get("Authorization"); // safer than req.headers["authorization"]

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  // Expect "Bearer <token>"
  const parts = authHeader.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") {
    return res.status(401).json({ message: "Invalid token format" });
  }

  const token = parts[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach user payload to request
    next(); // pass control
  } catch (error) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}
