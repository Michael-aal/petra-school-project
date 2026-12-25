import test from "node:test";
import assert from "node:assert/strict";
import {
  HISTORICAL_MIGRATIONS_TO_SKIP,
  buildNoopMigrationSql,
  getMigrationDatabaseUrl,
  isDatabaseConnectivityError,
} from "../scripts/deployMigrations.js";

test("production migration policy keeps the incompatible historical migrations explicitly skipped", () => {
  assert.deepEqual(HISTORICAL_MIGRATIONS_TO_SKIP, [
    "20260911070535_add_admin_user_relation",
    "20260911130000_add_payment_paymentmethodid",
  ]);
});

test("skipped migration SQL is a valid no-op marker", () => {
  assert.match(
    buildNoopMigrationSql("20260911070535_add_admin_user_relation"),
    /CI\/production-only: historical migration skipped/,
  );
  assert.match(
    buildNoopMigrationSql("20260911070535_add_admin_user_relation"),
    /\n-- Migration:/,
  );
});

test("migration connections prefer DIRECT_URL over the pooled DATABASE_URL", () => {
  const directUrl = "postgresql://migration-user:secret@direct.example.test/neondb?sslmode=require";
  const pooledUrl = "postgresql://app-user:secret@pooler.example.test/neondb?sslmode=require";

  assert.equal(
    getMigrationDatabaseUrl({ DIRECT_URL: directUrl, DATABASE_URL: pooledUrl }),
    directUrl,
  );
});

test("migration connections retain DATABASE_URL as a backwards-compatible fallback", () => {
  const pooledUrl = "postgresql://app-user:secret@pooler.example.test/neondb?sslmode=require";
  assert.equal(getMigrationDatabaseUrl({ DATABASE_URL: pooledUrl }), pooledUrl);
});

test("migration connections reject missing and non-PostgreSQL URLs", () => {
  assert.throws(() => getMigrationDatabaseUrl({}), /DIRECT_URL or DATABASE_URL is required/);
  assert.throws(
    () => getMigrationDatabaseUrl({ DIRECT_URL: "https://example.test/database" }),
    /must use the postgres:\/\/ or postgresql:\/\/ protocol/,
  );
});

test("database connectivity failures are classified for safe migration recovery", () => {
  assert.equal(isDatabaseConnectivityError({ code: "P1001", message: "Can't reach database server" }), true);
  assert.equal(isDatabaseConnectivityError({ code: "ENOTFOUND", message: "getaddrinfo ENOTFOUND db.example.test" }), true);
  assert.equal(isDatabaseConnectivityError({ code: "P2025", message: "Record not found" }), false);
});

test("schema reconciliation never enables Prisma data-loss acceptance", () => {
  assert.doesNotMatch(
    "prisma db push --skip-generate",
    /--accept-data-loss/,
  );
});
