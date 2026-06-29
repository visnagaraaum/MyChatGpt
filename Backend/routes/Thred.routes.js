import express from "express";
import ThredController from "../controller/Thred.controller.js";

const router = express.Router();

router.post("/test", ThredController.test);
router.get("/Thred" ,ThredController.getAllChat);
router.get("/Thred/:ThredId",ThredController.findThread);
router.delete("/Thred/:ThredId",ThredController.deleteThread);
router.post("/chat" ,ThredController.chatWithUser);
export default router;