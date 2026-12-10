import { Request, Response } from "express";
import { prisma } from "../src/generated/prisma/prisma.js";

class PosterController {
  getPosters = async (_req: Request, res: Response) => {
    try {
      const posters = await prisma.posters.findMany({
        // Tager hver plakats genrer med (via koblingstabellen genrePosterRel)
        include: {
          genreRelations: {
            include: {
              genre: true,
            },
          },
        },
      });
      return res.status(200).json(posters);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Kunne ikke hente plakater" });
    }
  };
  
  getPoster = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Ugyldigt plakat-id" });
    }

    try {
      const poster = await prisma.posters.findUnique({
        where: { id },
      });

      if (!poster) {
        return res.status(404).json({ error: "Plakaten blev ikke fundet" });
      }

      return res.status(200).json(poster);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Kunne ikke hente plakaten" });
    }
  };

  createPoster = async (req: Request, res: Response) => {
    const { name, slug, description, image, width, height, price, stock } =
      req.body ?? {};

    if (
      typeof name !== "string" ||
      typeof slug !== "string" ||
      typeof description !== "string" ||
      typeof image !== "string" ||
      !Number.isInteger(width) ||
      !Number.isInteger(height) ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      !Number.isInteger(stock)
    ) {
      return res.status(400).json({
        error:
          "Name, slug, description og image skal være tekst. Width, height og stock skal være hele tal. Price skal være et tal.",
      });
    }

    try {
      const poster = await prisma.posters.create({
        data: {
          name,
          slug,
          description,
          image,
          width,
          height,
          price,
          stock,
        },
      });

      return res.status(201).json(poster);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Kunne ikke oprette plakaten" });
    }
  };

  updatePoster = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { name, slug, description, image, width, height, price, stock } =
      req.body ?? {};

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Ugyldigt plakat-id" });
    }

    if (
      typeof name !== "string" ||
      typeof slug !== "string" ||
      typeof description !== "string" ||
      typeof image !== "string" ||
      !Number.isInteger(width) ||
      !Number.isInteger(height) ||
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      !Number.isInteger(stock)
    ) {
      return res.status(400).json({
        error:
          "Name, slug, description og image skal være tekst. Width, height og stock skal være hele tal. Price skal være et tal.",
      });
    }

    try {
      const poster = await prisma.posters.update({
        where: { id },
        data: {
          name,
          slug,
          description,
          image,
          width,
          height,
          price,
          stock,
        },
      });

      return res.status(200).json(poster);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Kunne ikke opdatere plakaten" });
    }
  };

  deletePoster = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ error: "Ugyldigt plakat-id" });
    }

    try {
      await prisma.posters.delete({
        where: { id },
      });

      return res.status(200).json({
        message: `Plakat nr. ${id} er slettet`,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Kunne ikke slette plakaten" });
    }
  };


}
export const posterController = new PosterController();