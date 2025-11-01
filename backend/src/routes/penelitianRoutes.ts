import express from "express";
import { authenticateToken } from "../middleware/authMiddleware";
import {
    getAllPenelitian,
    createPenelitian,
    updatePenelitian,
    deletePenelitian,
} from "../controllers/penelitianController";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Penelitian
 *   description: Endpoint CRUD untuk data penelitian (butuh autentikasi)
 */

/**
 * @swagger
 * /api/penelitian:
 *   get:
 *     summary: Ambil semua data penelitian milik user (private)
 *     tags: [Penelitian]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daftar penelitian
 */
router.get("/", authenticateToken, getAllPenelitian);

/**
 * @swagger
 * /api/penelitian:
 *   post:
 *     summary: Tambah data penelitian baru
 *     tags: [Penelitian]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - judul
 *               - tahun
 *             properties:
 *               judul:
 *                 type: string
 *               abstrak:
 *                 type: string
 *               tahun:
 *                 type: integer
 *               linkPDF:
 *                 type: string
 *     responses:
 *       200:
 *         description: Penelitian berhasil ditambahkan
 */
router.post("/", authenticateToken, createPenelitian);

/**
 * @swagger
 * /api/penelitian/{id}:
 *   put:
 *     summary: Update data penelitian
 *     tags: [Penelitian]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               judul: { type: string }
 *               abstrak: { type: string }
 *               tahun: { type: integer }
 *               linkPDF: { type: string }
 *     responses:
 *       200:
 *         description: Penelitian berhasil diperbarui
 */
router.put("/:id", authenticateToken, updatePenelitian);

/**
 * @swagger
 * /api/penelitian/{id}:
 *   delete:
 *     summary: Hapus data penelitian
 *     tags: [Penelitian]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Penelitian berhasil dihapus
 */
router.delete("/:id", authenticateToken, deletePenelitian);

export default router;
