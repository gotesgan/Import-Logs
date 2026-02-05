import { Router } from "express";
import { fetchImportLog } from "../controller/fetchImportLog.controller.js";

const router = Router();

router.get("/import-logs", fetchImportLog);

export default router;
