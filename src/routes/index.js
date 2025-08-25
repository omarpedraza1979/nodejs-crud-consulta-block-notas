const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
   res.render('index');
   //res.send('index');
});

router.get('/about', (req, res) => {
  res.render('about');
  //res.send('about');
});

  
module.exports = router;
