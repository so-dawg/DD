const ApiError = require("../utils/ApiError");
const jwt = require("../utils/jwt");

// Reads "Authorization: Bearer <token>", verifies it, attaches req.user.
// Call before requireRole() — it populates req.user with { id, role }.
async function authenticate(req, _res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    throw ApiError.unauthenticated();
  }

  let payload;
  try {
    payload = jwt.verify(token);
  } catch {
    throw ApiError.unauthenticated("Invalid or expired token.");
  }

  // Reject tokens for deleted accounts; use the current role from the DB.
  const { User } = require("../models");
  const user = await User.findOne({
    where: { id: payload.sub, deleted_at: null },
    attributes: ["id", "role"],
  });
  if (!user) throw ApiError.unauthenticated("Account no longer exists.");

  req.user = { id: user.id, role: user.role };
  next();
}

// Factory that returns middleware — only allows access if req.user.role
// matches one of the given roles. Must come after authenticate().
function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user) throw ApiError.unauthenticated();
    if (!roles.includes(req.user.role)) throw ApiError.forbidden();
    next();
  };
}

module.exports = { authenticate, requireRole };
