import express from "express";
import { getPublicResearch } from "../controllers/publicController";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Public
 *   description: Endpoint untuk melihat data penelitian publik tanpa login
 */

/**
 * @swagger
 * /api/public/research:
 *   get:
 *     summary: Ambil semua data penelitian publik (tanpa autentikasi)
 *     tags: [Public]
 *     responses:
 *       200:
 *         description: Daftar penelitian publik
 */
router.get("/research", getPublicResearch);

export default router;
