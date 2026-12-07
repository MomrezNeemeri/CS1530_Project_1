import { describe, expect, it } from "vitest";
import type { Doc, Id } from "../convex/_generated/dataModel";
import {
  removeIncomeStream,
  summarizeIncomeStreams,
} from "../convex/incomeStreams";

function makeStream(
  id: string,
  name: string,
  amountCents: number,
  frequency: Doc<"incomeStreams">["frequency"],
): Doc<"incomeStreams"> {
  return {
    _id: id as Id<"incomeStreams">,
    _creationTime: 0,
    name,
    amountCents,
    frequency,
  };
}

function createFakeDb(initial: Doc<"incomeStreams">[]) {
  const store = new Map<Id<"incomeStreams">, Doc<"incomeStreams">>(
    initial.map((doc) => [doc._id, doc]),
  );

  return {
    store,
    async get(_table: "incomeStreams", id: Id<"incomeStreams">) {
      return store.get(id) ?? null;
    },
    async delete(_table: "incomeStreams", id: Id<"incomeStreams">) {
      store.delete(id);
    },
  };
}

// US6: deleting an income stream removes it and recalculates total monthly income.
describe("removeIncomeStream", () => {
  it("deletes an existing stream and leaves the rest intact", async () => {
    const jobA = makeStream("stream-1", "Campus job", 10000, "weekly");
    const jobB = makeStream("stream-2", "Tutoring", 50000, "monthly");
    const db = createFakeDb([jobA, jobB]);

    expect(summarizeIncomeStreams([...db.store.values()]).totalMonthlyCents).toBe(
      43333 + 50000,
    );

    await removeIncomeStream(db, jobA._id);

    const after = summarizeIncomeStreams([...db.store.values()]);
    expect(after.streams).toHaveLength(1);
    expect(after.streams[0]._id).toBe(jobB._id);
    expect(after.totalMonthlyCents).toBe(50000);
  });

  it("recalculates total monthly income to zero when the last stream is deleted", async () => {
    const job = makeStream("stream-1", "Internship", 100000, "biweekly");
    const db = createFakeDb([job]);

    await removeIncomeStream(db, job._id);

    const after = summarizeIncomeStreams([...db.store.values()]);
    expect(after.streams).toEqual([]);
    expect(after.totalMonthlyCents).toBe(0);
  });

  it("throws when trying to delete a missing income stream", async () => {
    const db = createFakeDb([]);
    await expect(
      removeIncomeStream(db, "missing-id" as Id<"incomeStreams">),
    ).rejects.toThrow("Income stream not found.");
  });
});
