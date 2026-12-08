import type { HasDefault, HasRuntimeDefault, IsPrimaryKey } from 'drizzle-orm';
import type { PgUUIDBuilder } from 'drizzle-orm/pg-core';
import { uuid as $uuid } from 'drizzle-orm/pg-core';
import { v7 } from 'uuid';

/**
 * Primary key column that defaults to a v7 UUID generated in code, not by the database.
 *
 * @param name Database column name.
 * @returns A UUID primary key column builder with a runtime default.
 *
 * @example
 * ```ts
 * export const users = pgTable('users', {
 *   id: generateUuid('id'),
 *   ...generateTimestamps(),
 * });
 * ```
 */
export function generateUuid(
  name?: string,
): HasRuntimeDefault<HasDefault<IsPrimaryKey<PgUUIDBuilder>>> {
  return $uuid(name)
    .primaryKey()
    .$defaultFn(() => v7());
}
