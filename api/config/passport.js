// config/passport.js
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const { User } = require('../model/user.model');

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_CALLBACK_URL,
}, async (accessToken, refreshToken, profile, done) => {
  try {
    const email = profile.emails[0].value; // fixed: 'emails' not 'email'

    let user = await User.findOne({ email });

    if (!user) {
      user = new User({
        first_name: profile.name?.givenName || 'NoFirstName',
        last_name: profile.name?.familyName || 'NoLastName',
        username: profile.displayName || email,
        email,
        age: 18, // or set default or null as per your schema validation
        password: Math.random().toString(36).slice(-8), // temp password, you can improve this logic
        current_stage: 'single',
        birth_date: new Date(1990, 0, 1), // placeholder birthdate, adjust as needed
        role: 'user',
      });
      await user.save();
    }

    return done(null, user);
  } catch (error) {
    return done(error, null);
  }
}));

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

module.exports = passport;
