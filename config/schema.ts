
import { integer, pgTable, varchar,timestamp, json, text } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  credit: integer().default(2),
});


export const projectTable=pgTable("project",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    projectId:varchar(),
    userId:varchar().references(() => usersTable.email),
    createdOn:timestamp().defaultNow(),
})

export const frameTable=pgTable("frame",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    frameId:varchar(),
    projectId:varchar().references(() => projectTable.projectId ),
    createdOn:timestamp().defaultNow(),
    code:text(),
})

export const chatTable=pgTable("chat",{
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    chatMessage:json(),
    projectId:varchar().references(() => projectTable.projectId),
      userId:varchar().references(() => usersTable.email),
    createdOn:timestamp().defaultNow(),
    frameId:varchar().references(() => frameTable.frameId),
})