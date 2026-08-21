const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'campus_hub_secret_key_12345', {
    expiresIn: '30d'
  });
};

module.exports = generateToken;
