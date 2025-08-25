const {format} = require('timeago.js');

const helpers = {};

helpers.timeago = (timestamp) => {
   console.log('IMPRIMIENDO LINKS : ',links);     
   return format(timestamp);
};

module.exports = helpers;