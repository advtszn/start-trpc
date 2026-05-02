import { TRPCError } from "@trpc/server";
import z from "zod";
import { createTRPCRouter, publicProcedure } from "../init.trpc";

export interface IUser {
  id: string;
  email: string;
  username: string;
}

const users: IUser[] = [
  {
    id: "UOpFDKJFDseeDBqGf62Mn",
    email: "hey@advtszn.xyz",
    username: "advtszn",
  },
];

export const userRouter = createTRPCRouter({
  all: publicProcedure.query(async () => users),

  get: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input: { id } }) => {
      const user = users.find((user) => user.id === id);

      if (!user) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "User not found",
        });
      }

      return user;
    }),
});
