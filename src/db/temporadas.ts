import { pgTable, serial, varchar, integer } from 'drizzle-orm/pg-core'
import { series } from './series'

export const temporadas = pgTable('temporadas', {
  id: serial('id').primaryKey(),
  serieId: integer('serie_id').references(() => series.id),
  numero: integer('numero').notNull(),
  titulo: varchar('titulo', { length: 255 }),
  ano: integer('ano')
})