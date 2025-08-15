import express from "express";
 
import { regestercompany } from "../controllers/company.controllers.js";
import pkg from "express-openid-connect";
const { requiresAuth } = pkg;

const companyroute = express.Router();
companyroute.route("/regestercompany").post(
  requiresAuth(), // Auth0 middleware
  (req, res, next) => {
    // Attach Auth0 user ID to req.id
    req.id = req.oidc.user.sub;
    next();
  },
  regestercompany
);

export default companyroute;
