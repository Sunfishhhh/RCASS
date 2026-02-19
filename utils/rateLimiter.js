//limiter installed



const rateLimit = require("express-rate-limit");





//  API limiter




const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  message: {
    message: "Too many requests. Please try again later.",
  },
});





// Strict limiter for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10, // only 10 login/register attempts
  message: {
    message: "Too many login attempts. Try again later.",
  },
});

module.exports = {
  apiLimiter,
  authLimiter,
};
