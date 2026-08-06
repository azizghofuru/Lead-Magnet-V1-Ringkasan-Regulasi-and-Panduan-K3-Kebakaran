import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";

const { Pool } = pg;

let pool: pg.Pool | null = null;
let db: any = null;

if (process.env.DATABASE_URL) {
  try {
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
    db = drizzle(pool, { schema });
  } catch (err) {
    console.warn("[AI Studio] Database connection failed, falling back to mock:", err);
  }
}

if (!db) {
  console.warn("[AI Studio] DATABASE_URL not set — using in-memory store for leads");
  const inMemoryLeads: any[] = [];
  db = {
    insert: (_table: any) => ({
      values: (val: any) => ({
        returning: async () => {
          const newLead = {
            id: inMemoryLeads.length + 1,
            ...val,
            submittedAt: new Date(),
          };
          inMemoryLeads.push(newLead);
          return [newLead];
        },
      }),
    }),
    select: () => ({
      from: (_table: any) => ({
        orderBy: async (_order: any) => {
          return [...inMemoryLeads].reverse();
        },
      }),
    }),
  };
}

export { pool, db };
export * from "./schema";

