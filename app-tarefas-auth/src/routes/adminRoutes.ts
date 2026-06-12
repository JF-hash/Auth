import { Router } from "express";
import { requireAuth } from "../middlewares/requireAuth";
import { requireRole } from "../middlewares/requireRole";
import { Role } from "../types/role";
import * as userModel from "../models/userModel";

const router = Router();

router.get(
  "/admin",
  requireAuth,
  requireRole(Role.ADMIN),
  async (req, res) => {
    const usuarios = await userModel.carregar();

    res.render("admin", {
      usuarios,
    });
  }
);

export default router;