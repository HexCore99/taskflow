import { integer, pgTable, varchar } from "drizzle-orm/pg-core"

export const usersTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 255 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 255 }).notNull().unique(),
	phone: varchar({ length: 20 }).unique(),
})

/*
id can be missing when creating a user. But when selecting a user
there will be a id. to resolve this issue we had to create a Interface where id would be optional.

for that reason, drizzle gives us two option, one is Select(with id) and one is infer (without id)
*/

export type User = typeof usersTable.$inferSelect
export type NewUser = typeof usersTable.$inferInsert
