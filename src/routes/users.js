const express = require('express');
const router = express.Router();

const User = require('../models/users');
const passport = require('passport');
             

router.post('/users/signin', (req, res, next) => {
  passport.authenticate('local',{
      successRedirect: '/notes',
      failureRedirect: '/users/signin',
      failureFlash: true
 })(req, res, next);
});

router.get('/users/signin', (req, res) => {
  res.render('users/signin');
});

router.get('/users/signup', (req, res) => {
  res.render('users/signup');
});


router.get('/users/logout', function(req, res, next) {
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/');
  });
});

  
router.post('/users/signup', async (req, res) => {
  console.log(req.body);
  const { name, email, password, passwordConfirm } = req.body;
  const errors = [];

/*  if (name.length <= 0){
    errors.push({text:'Please Insert your name'});
  }
 */ 
  if (password != passwordConfirm){
     errors.push({text:'Password do not match'});
  }

  if (password.length < 6){
    errors.push({text:'Password must be at least 6 characters'});
  }

  if(errors.length > 0){
    res.render('users/signup',{
      errors,
      name,
      email,
      passwordConfirm
    });
  }else{
   /*const emailUser = await User.findOne({ email: email});
   const email1 = emailUser.email;
   console.log('VALOR email : '+email1);
   if (email1){
      req.flash('error_msg','Email is already in use');
      res.redirect('/users/signin');
    }*/
  
    const newUser = new User({name, email, password, passwordConfirm});  
    newUser.password = await newUser.encrytPassword(password);
    await newUser.save();
    req.flash('success_msg','You are registered');
    res.redirect('/users/signin');
  }

});


module.exports = router;
