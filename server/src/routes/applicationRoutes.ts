import { Router } from "express";
import {
  createApplication,
  getApplications,
  getApplication,
  updateApplication,
  deleteApplication,
} from "../controllers/applicationController";
import { adminUpdateApplication } from "../controllers/adminUpdateApplication";
import { requireAuth } from "../middleware/auth";
import { requireAdmin } from "../middleware/admin";
import validate from "../middleware/validate";
import upload from "../middleware/upload";
import { createApplicationSchema } from "../validators/applicationValidator";
import { updateApplicationSchema } from "../validators/applicationValidator";
import { adminUpdateApplicationSchema } from "../validators/applicationValidator";

const router = Router();

router.use(requireAuth);

router.post(
  "/applications/create",
  /*
    #swagger.tags = ['Applications']
    #swagger.security = [{ "bearerAuth": [] }]
  */
  upload.single("resume"),
  validate(createApplicationSchema),
  createApplication,
);

router.get(
  "/applications",
  /* #swagger.tags = ['Applications'] */
  /* #swagger.security = [{ "bearerAuth": [] }] */
  getApplications,
);

router.get(
  "/applications/:id",
  /* #swagger.tags = ['Applications'] */
  /* #swagger.security = [{ "bearerAuth": [] }] */
  getApplication,
);

router.patch(
  "/applications/:id",
  /*
    #swagger.tags = ['Applications']
    #swagger.security = [{ "bearerAuth": [] }]
  */
  upload.single("resume"),
  validate(updateApplicationSchema),
  updateApplication,
);

router.patch(
  "/admin/applications/:id",
  /* #swagger.tags = ['Applications'] */
  /* #swagger.security = [{ "bearerAuth": [] }] */
  /*
    #swagger.parameters['body'] = {
      in: 'body',
      schema: { $ref: '#/definitions/AdminApplicationUpdate' }
    }
  */
  requireAdmin,
  validate(adminUpdateApplicationSchema),
  adminUpdateApplication,
);

router.delete(
  "/applications/:id",
  /* #swagger.tags = ['Applications'] */
  /* #swagger.security = [{ "bearerAuth": [] }] */
  deleteApplication,
);

export default router;
