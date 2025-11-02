const jwt = require('jsonwebtoken');

exports.generate_token = (user_id) => {
  return jwt.sign(
    { user_id },
    process.env.JWT_SECRET_KEY,
    { expiresIn: '7d' }
  );
};
