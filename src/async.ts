import { db } from "./db"
import { usersTable } from "./db/schema/users"

async function main() {
	const inserted = await db
		.insert(usersTable)
		.values({
			name: "hexcr",
			age: 24,
			email: "hexcr@gmail.com",
		})
		.returning()
	console.log(inserted)
}
main()
