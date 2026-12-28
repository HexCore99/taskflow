/*
Flow:
repository -> service -> controller -> route
*/

import { eq } from "drizzle-orm";
import { db } from "../../db";
import { type NewUser, usersTable } from "../../db/schema/users";

export const findAll = () => {
  return db.select().from(usersTable);
};

//Why async Here ? Ans: for destructuring the result
export const findById = async (id: number) => {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, id));
  return user;
};

export const findByemail = async (email: string) => {
  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));
  return user;
};

export const create = async (data: NewUser) => {
  const [user] = await db.insert(usersTable).values(data).returning();
  return user;
};

// what is Partial ?
// Ans: Partial<T> : makes every data field optional
export const update = async (id: number, data: Partial<NewUser>) => {
  const [user] = await db
    .update(usersTable)
    .set(data)
    .where(eq(usersTable.id, id))
    .returning();

  console.log(user);
  return user;
};

export const remove = async (id: number) => {
  const [user] = await db
    .delete(usersTable)
    .where(eq(usersTable.id, id))
    .returning();
  return user;
};
