// Henter Express og typer til requests og responses
 import express, { Request, Response } from "express";
// Henter dotenv, som indlæser variabler fra .env
import dotenv from 'dotenv'
import { userRouter } from "../routes/userRoutes.js";
import { prisma } from "./generated/prisma/prisma.js";
import { authRouter } from "../routes/authRouter.js";
import { genreRouter } from "../routes/genreRouter.js";
import { posterRouter } from "../routes/posterRouter.js";
// cors – lader frontend på en anden adresse (Live Server) hente data fra API'et
import cors from "cors";

// Indlæser variablerne fra .env
dotenv.config()
// Bruger porten fra .env eller 3000, hvis SERVERPORT mangler
const port = process.env.SERVERPORT ?? 3000

// Opretter Express-appen
const app = express()

// Tillader at frontend (fx 127.0.0.1:5500) må hente data fra API'et
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRouter);

// Viser en velkomstbesked på forsiden
app.get("/", (req: Request, res: Response) => {
    res.send('Velkomment til Wallywood')
})

app.use("/users", userRouter);
 
app.use("/posters", posterRouter);


app.use("/genres", genreRouter);



// Viser en besked, hvis ingen route matcher adressen
app.use((req: Request, res: Response) => {
    res.send('404: Siden blev ikke fundet')
})

// Starter serveren på den valgte port
app.listen(port, () => {
    console.log(`Server kører på adresse http://localhost:${port}`);
    
})

