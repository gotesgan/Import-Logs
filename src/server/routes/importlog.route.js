import { Router } from "express";
import { fetchImportLog } from "../controller/fetchImportLog.controller.js";

const router = Router();

router.get("", fetchImportLog);
router.get("/", fetchImportLog);

export default router;
