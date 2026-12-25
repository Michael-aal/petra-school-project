import "./config/loadEnv.js";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "node prisma/seed.js",
  },
  datasource: {
    // Prisma CLI migrations should use Neon’s direct endpoint when configured.
    // Keep DATABASE_URL as a backwards-compatible fallback for existing setups.
    url: process.env.DIRECT_URL || process.env.DATABASE_URL || "",
  },
});
