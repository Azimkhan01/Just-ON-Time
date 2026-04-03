const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/justontime").then(function() {
    console.log("database connected succesfully ");
}).catch(function(err) {
    console.log("err",err);
})