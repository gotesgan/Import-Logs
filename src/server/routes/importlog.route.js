import { Router } from "express";
import { fetchImportLog } from "../controller/fetchImportLog.controller.js";

const router = Router();

// Support both `/api/v1/log` and `/api/v1/log/` when strict routing is enabled.
router.get("", fetchImportLog);
router.get("/", fetchImportLog);

export default router;
