import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client.ts";

const adapter = new PrismaMariaDb({
  host: `localhost`,
  user: `root`,
  port: `3306`,
  password: `1234`,
  database: `meeting`,
});

export const prisma = new PrismaClient({ adapter });
