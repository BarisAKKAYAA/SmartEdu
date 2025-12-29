const User = require('../models/user');

module.exports = async (req, res, next) => {
  try {
    if (!req.session.userID) {
      return res.redirect('/login');
    }
    const user = await User.findById(req.session.userID);
    if (!user) {
      return res.redirect('/login');
    }
    next();
  } catch (err) {
    console.error(err);
    return res.redirect('/login');
  }
};
