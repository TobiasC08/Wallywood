import "dotenv/config";
import { PrismaClient } from "./client.js";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";


const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./wallywood.db"
});

export const prisma = new PrismaClient({ adapter });