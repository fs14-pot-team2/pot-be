import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { assertEmptyProductionSeedDatabase } from "../prisma/seed-protection.js";
import type { Prisma } from "../src/generated/prisma/client.js";

function createMockTransaction(userCount: number, lockError?: Error) {
  const calls: string[] = [];

  const tx = {
    $executeRaw: async () => {
      calls.push("lock");

      if (lockError) {
        throw lockError;
      }

      return 0;
    },
    user: {
      count: async () => {
        calls.push("count");
        return userCount;
      },
    },
  } as unknown as Prisma.TransactionClient;

  return { tx, calls };
}

describe("assertEmptyProductionSeedDatabase", () => {
  it("사용자가 없는 운영 DB의 시딩을 허용한다", async () => {
    const { tx, calls } = createMockTransaction(0);

    await assert.doesNotReject(() => assertEmptyProductionSeedDatabase(tx));

    assert.deepEqual(calls, ["lock", "count"]);
  });

  it("기존 사용자가 있는 운영 DB의 시딩을 차단한다", async () => {
    const { tx, calls } = createMockTransaction(1);

    await assert.rejects(
      () => assertEmptyProductionSeedDatabase(tx),
      /운영 DB에 기존 데이터가 존재하여 시딩을 중단합니다/,
    );

    assert.deepEqual(calls, ["lock", "count"]);
  });

  it("테이블 잠금에 실패하면 시딩을 중단한다", async () => {
    const lockError = new Error("테이블 잠금 실패");
    const { tx, calls } = createMockTransaction(0, lockError);

    await assert.rejects(() => assertEmptyProductionSeedDatabase(tx), /테이블 잠금 실패/);

    assert.deepEqual(calls, ["lock"]);
  });
});
