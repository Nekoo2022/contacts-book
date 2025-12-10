import express from "express";
import * as controller from "../controllers/contactsController.js";
import validateContact from "../middlewares/validateContact.js";

const router = express.Router();

// GET /api/contacts
router.get("/", controller.getAllContacts);

// GET /api/contacts/:id
router.get("/:id", controller.getContactById);

// POST /api/contacts
router.post("/", validateContact, controller.createContact);

// PUT /api/contacts/:id
router.put("/:id", validateContact, controller.updateContact);

// DELETE /api/contacts/:id
router.delete("/:id", controller.deleteContact);

export default router;
