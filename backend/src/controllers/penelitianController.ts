import { Request, Response } from "express";
import prisma from "../config/prisma";

// 🟢 Ambil semua data penelitian milik user login
export const getAllPenelitian = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;
        const penelitian = await prisma.penelitian.findMany({
            where: { userId },
            include: { user: true },
            orderBy: { createdAt: "desc" },
        });
        res.json(penelitian);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data penelitian", error });
    }
};

// 🟢 Tambah data penelitian baru
export const createPenelitian = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;
        const { judul, abstrak, tahun, linkPDF } = req.body;

        const newPenelitian = await prisma.penelitian.create({
            data: { judul, abstrak, tahun: Number(tahun), linkPDF, userId },
        });
        res.json(newPenelitian);
    } catch (error) {
        res.status(500).json({ message: "Gagal menambah data penelitian", error });
    }
};

// 🟡 Update data penelitian
export const updatePenelitian = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { judul, abstrak, tahun, linkPDF, status } = req.body;

        const updated = await prisma.penelitian.update({
            where: { id: Number(id) },
            data: { judul, abstrak, tahun: Number(tahun), linkPDF, status },
        });
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: "Gagal memperbarui data penelitian", error });
    }
};

// 🔴 Hapus penelitian
export const deletePenelitian = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await prisma.penelitian.delete({ where: { id: Number(id) } });
        res.json({ message: "Penelitian berhasil dihapus" });
    } catch (error) {
        res.status(500).json({ message: "Gagal menghapus data penelitian", error });
    }
};
