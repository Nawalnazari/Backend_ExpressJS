import express from "express";
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  loginUser,
} from "../controller/userController.js";

const router = express.Router();

// CRUD Routes
router.get("/users", getAllUsers); // GET all users
router.get("/users/:id", getUserById); // GET single user
router.post("/users/signup", createUser); // CREATE user
router.put("/users/:id", updateUser); // UPDATE user
router.delete("/users/:id", deleteUser); // DELETE user
router.post("/users/login", loginUser); // LOGIN user

export default router;
