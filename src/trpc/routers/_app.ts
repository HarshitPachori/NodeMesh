import { db, Users } from "@/db/drizzle";
import { baseProcedure, createTRPCRouter } from "../init";

export const appRouter = createTRPCRouter({
  getUsers: baseProcedure
    .query(() => {
      return db.select().from(Users)
    }),
});

export type AppRouter = typeof appRouter;
