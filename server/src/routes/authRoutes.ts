import { Router } from "express";
import { deleteUser, login, register } from "../controllers/authController";
import { loginLimiter, registerLimiter } from "../middleware/rateLimiter";
import { loginSchema, registerSchema } from "../validators/authValidator";
import validate from "../middleware/validate";
import { refreshTokenController } from "../controllers/refreshToken";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.post(
  "/register",
  registerLimiter,
  validate(registerSchema),
  /* #swagger.tags = ['Authentication'] */
  register,
);

router.post(
  "/login",
  loginLimiter,
  validate(loginSchema),
  /* #swagger.tags = ['Authentication'] */
  login,
);

router.delete(
  "/delete/:id",
  requireAuth,
  /* #swagger.tags = ['Authentication'] */ deleteUser,
);

router.post(
  "/refresh",
  /* #swagger.tags = ['Authentication'] */
  refreshTokenController,
);

export default router;
