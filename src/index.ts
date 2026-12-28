import { db } from "./db"

const main = async () => {
	try {
		const result = await db.execute<{ now: Date }>("select now()")
		console.log("Dateabase connected successfully")
		console.log(result.rows)
	} catch (err) {
		console.error("Database connection failed", err)
		process.exitCode = 1
	} finally {
		await db.$client.end()
	}
}

main()
