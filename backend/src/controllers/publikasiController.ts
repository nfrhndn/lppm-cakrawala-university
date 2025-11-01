import { Request, Response } from "express";
import prisma from "../config/prisma";

// 🟢 Ambil semua publikasi milik user login
export const getAllPublikasi = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;
        const publikasi = await prisma.publikasi.findMany({
            where: { userId },
            include: { user: true },
            orderBy: { createdAt: "desc" },
        });
        res.json(publikasi);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data publikasi", error });
    }
};

// 🟢 Tambah publikasi baru
export const createPublikasi = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;
        const { judul, deskripsi, tahun, linkPDF } = req.body;

        const newPublikasi = await prisma.publikasi.create({
            data: { judul, deskripsi, tahun: Number(tahun), linkPDF, userId },
        });
        res.json(newPublikasi);
    } catch (error) {
        res.status(500).json({ message: "Gagal menambah data publikasi", error });
    }
};

// 🟡 Update publikasi
export const updatePublikasi = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { judul, deskripsi, tahun, linkPDF } = req.body;

        const updated = await prisma.publikasi.update({
            where: { id: Number(id) },
            data: { judul, deskripsi, tahun: Number(tahun), linkPDF },
        });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: "Gagal memperbarui publikasi", error });
    }
};

// 🔴 Hapus publikasi
export const deletePublikasi = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.publikasi.delete({ where: { id: Number(id) } });
        res.json({ message: "Publikasi berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ message: "Gagal menghapus publikasi", error });
    }
};
