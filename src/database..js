const mongoose = require('mongoose');

mongoose.set("strictQuery", false);
mongoose.connect('mongodb://127.0.0.1:27017/mystore',
    {useNewUrlParser: true}
).then(db => console.log('DB is connected'))
 .catch(err => console.err(err));


