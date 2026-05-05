import { pgTable, serial, varchar } from 'drizzle-orm/pg-core'

export const generos = pgTable('generos', {
  id: serial('id').primaryKey(),
  nome: varchar('nome', { length: 100 }).notNull(),
  slug: varchar('slug', { length: 100 }).unique().notNull()
})