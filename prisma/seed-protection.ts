import type { Prisma } from "../src/generated/prisma/client.js";

export async function assertEmptyProductionSeedDatabase(tx: Prisma.TransactionClient) {
  await tx.$executeRaw`LOCK TABLE "public"."User" IN SHARE ROW EXCLUSIVE MODE NOWAIT`;

  const userCount = await tx.user.count();

  if (userCount > 0) {
    throw new Error("운영 DB에 기존 데이터가 존재하여 시딩을 중단합니다.");
  }
}
