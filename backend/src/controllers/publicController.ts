import { Request, Response } from "express";
import prisma from "../config/prisma";

export const getPublicResearch = async (req: Request, res: Response) => {
    try {
        const penelitian = await prisma.penelitian.findMany({
            select: {
                id: true,
                judul: true,
                abstrak: true,
                tahun: true,
                linkPDF: true,
                status: true,
            },
            where: { status: "APPROVED" }, // hanya tampilkan yang disetujui
        });
        res.json(penelitian);
    } catch (err) {
        res.status(500).json({ message: "Gagal mengambil data publik", error: err });
    }
};
