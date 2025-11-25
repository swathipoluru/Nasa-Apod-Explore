import express from "express";
import { fetchAPOD } from "../apodService.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { date } = req.query;
    const data = await fetchAPOD(date);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
