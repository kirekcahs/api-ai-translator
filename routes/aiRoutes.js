import { Router } from "express";
import { getAIresponse } from "../controllers/aiController.js";
const router = Router();

router.get("/response", getAIresponse);

export default router;
