import { ImportLog } from "../../models/status.js";

export const fetchImportLog = async (req, res) => {
  try {
    const importLogs = await ImportLog.find();
    res.json(importLogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
