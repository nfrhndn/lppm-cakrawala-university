import express from "express";
import { getAllResearch, createResearch } from "../controllers/researchController";
import { authenticateToken as authenticate } from "../middleware/authMiddleware";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Research
 *   description: Endpoint untuk riset umum (contoh saja)
 */

/**
 * @swagger
 * /api/research:
 *   get:
 *     summary: Ambil semua data riset (private)
 *     tags: [Research]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daftar riset
 */
router.get("/", authenticate, getAllResearch);

/**
 * @swagger
 * /api/research:
 *   post:
 *     summary: Tambah data riset baru
 *     tags: [Research]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               judul: { type: string }
 *               tahun: { type: integer }
 *               linkPDF: { type: string }
 *     responses:
 *       200:
 *         description: Riset berhasil ditambahkan
 */
router.post("/", authenticate, createResearch);

export default router;
