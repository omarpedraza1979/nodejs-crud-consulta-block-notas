const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const User = require('../models/users');


passport.use('local',new LocalStrategy({
 usernameField : 'email'
}, async (email, password, done ) => {
    
    const user1 = await User.findOne({ email: email});
    //console.log('paso 2');
    //console.log('VALOR USUARIO : '+user1);

    if(!user1){
        return done(null, false, { message : 'Not user found'});
    }else{
       const match = await user1.matchPassword(password);
       if(match){
        return done(null, user1);
       } else{
        return done(null, false, { message : 'Incorrect password'});
       }
    }
}));


passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser((id, done) => {
 User.findById(id, (err, user) => {
       done(err, user);
 });
});
