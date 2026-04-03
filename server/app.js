require('dotenv').config();
require('./model/db')
const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const cors = require("cors");
const loginRouter = require('./routes/auth');
app.use(cors({
    origin: "*"
}));
app.use(cookieParser());
app.use(bodyParser.json());
app.use('/', loginRouter);
app.listen(process.env.PORT, () => {
    console.log("server is listening on port", process.env.PORT);
});
