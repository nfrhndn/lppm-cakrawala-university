import express from "express";
import { authenticateToken } from "../middleware/authMiddleware";
import {
    getAllPublikasi,
    createPublikasi,
    updatePublikasi,
    deletePublikasi,
} from "../controllers/publikasiController";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Publikasi
 *   description: Endpoint CRUD untuk publikasi dosen (butuh autentikasi)
 */

/**
 * @swagger
 * /api/publikasi:
 *   get:
 *     summary: Ambil semua data publikasi (private)
 *     tags: [Publikasi]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Daftar publikasi berhasil diambil
 */
router.get("/", authenticateToken, getAllPublikasi);

/**
 * @swagger
 * /api/publikasi:
 *   post:
 *     summary: Tambah data publikasi baru
 *     tags: [Publikasi]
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
 *               judul: { type: string }
 *               deskripsi: { type: string }
 *               tahun: { type: integer }
 *               linkPDF: { type: string }
 *     responses:
 *       200:
 *         description: Publikasi berhasil ditambahkan
 */
router.post("/", authenticateToken, createPublikasi);

/**
 * @swagger
 * /api/publikasi/{id}:
 *   put:
 *     summary: Update publikasi berdasarkan ID
 *     tags: [Publikasi]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Publikasi berhasil diperbarui
 */
router.put("/:id", authenticateToken, updatePublikasi);

/**
 * @swagger
 * /api/publikasi/{id}:
 *   delete:
 *     summary: Hapus publikasi berdasarkan ID
 *     tags: [Publikasi]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: Publikasi berhasil dihapus
 */
router.delete("/:id", authenticateToken, deletePublikasi);

export default router;
