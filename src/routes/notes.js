const express = require('express');
const router = express.Router();

const Note = require('../models/note');
const { isAuthenticate } = require('../helpers/auth');

router.get('/notes/add', isAuthenticate,  (req, res) => {
    res.render('notes/newnotes');
});

router.post('/notes/newnotes',  isAuthenticate , async (req, resp) =>{

   const { title, description } = req.body;
   const errors=[];
   if(!title){
     errors.push({text:'Please write a tittle'});
   }

   if(!description){
    errors.push({text:'Please write a description'});
   }

   if(errors.length > 0){
    resp.render('notes/newnotes',{
      errors,
      title,
      description
    });
   }else{
    const newNote = new Note({ title, description});
    newNote.user = req.user.id;
    console.log('Valor user : '+newNote.user);
    console.log(newNote);
    await newNote.save();
    req.flash('success_msg','Note added successfully');
    resp.redirect('/notes');
   }
});

router.get('/notes', isAuthenticate, async (req, res) => {
    const notes = await Note.find({user: req.user.id}).lean().sort({ date: 'desc'});
    console.log(notes);
    res.render('notes/allnotes',{notes});
});


router.get('/notes/edit/:id', isAuthenticate , async (req, res) => {
  console.log("imprimiendo req : "+req);
  const note = await  Note.findById(req.params.id).lean();
  console.log("imprimiendo nota : "+note);
  console.log("imprimiendo req : "+req.params.id);
  req.flash('success_msg','Note Updated successfully');
  res.render('notes/edit',{note});
});


router.post('/notes/edit/:id', async (req, res) => {
   console.log('PASO 1 ');
   const { title, description} = req.body;
   await Note.findByIdAndUpdate(req.params.id , { title, description});
   req.flash('success_msg','Note Updated successfully');
   res.redirect('/notes');
});


router.delete('/notes/delete/:id', async (req, res) => {
  console.log("Request Id a borrar "+ req.params.id);
  //const { title, description} = req.body;
  await Note.findByIdAndDelete(req.params.id);
  req.flash('success_msg','Note deleted successfully');
  res.redirect('/notes');
  
});


module.exports = router;
