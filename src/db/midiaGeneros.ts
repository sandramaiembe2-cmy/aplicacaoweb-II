import { pgTable, serial, varchar, integer } from 'drizzle-orm/pg-core'
import { generos } from './generos'

export const midiaGeneros = pgTable('midia_generos', {
  id: serial('id').primaryKey(),
  midiaId: integer('midia_id').notNull(),
  tipoMidia: varchar('tipo_midia', { length: 10 }),
  generoId: integer('genero_id').references(() => generos.id)
})