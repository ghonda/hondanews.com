import database from "infra/database.js";
import orchestrator from "tests/orchestrator.js";

beforeAll(async () => {
    await orchestrator.clearDatabase();
    await orchestrator.runPendingMigrations();
});

describe("Database schema", () => {
    // O CI roda em UTC, onde uma coluna sem fuso não causa falha visível.
    test("Date columns store the time zone", async () => {
        const result = await database.query(`
            SELECT table_name, column_name
            FROM information_schema.columns
            WHERE table_schema = 'public'
              AND table_name <> 'pgmigrations'
              AND data_type = 'timestamp without time zone'
            ORDER BY table_name, column_name;
        `);

        expect(result.rows).toEqual([]);
    });
});
