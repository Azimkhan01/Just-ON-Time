const { login } = require('../controller/login');
const { me } = require('../controller/me');
const { getReport, getReportById, addHelper, getHelper } = require('../controller/report');
const { auth } = require('../middleware/auth');

const Router = require('express').Router()
Router.route('/login').post(login);
Router.route("/me").get(auth,me);
Router.route("/report").get(auth,getReport)
Router.route("/report/:id").get(auth,getReportById)
Router.get("/helper/:reportId", auth, getHelper);        // user checks
Router.post("/helper", auth, addHelper);          // user requests
module.exports = Router