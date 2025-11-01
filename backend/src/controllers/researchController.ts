import { Request, Response } from "express";
import prisma from "../config/prisma";

// ✅ Get all penelitian (private)
export const getAllResearch = async (req: Request, res: Response) => {
    try {
        const penelitian = await prisma.penelitian.findMany({
            where: { userId: (req as any).user.id },
        });
        res.json(penelitian);
    } catch (err) {
        res.status(500).json({ message: "Gagal mengambil data penelitian", error: err });
    }
};

// ✅ Create new penelitian
export const createResearch = async (req: Request, res: Response) => {
    try {
        const { judul, abstrak, tahun, linkPDF } = req.body;
        const userId = (req as any).user.id;

        const newPenelitian = await prisma.penelitian.create({
            data: { judul, abstrak, tahun: parseInt(tahun), linkPDF, userId },
        });

        res.json({ message: "Penelitian berhasil ditambahkan", data: newPenelitian });
    } catch (err) {
        res.status(500).json({ message: "Gagal menambah penelitian", error: err });
    }
};
