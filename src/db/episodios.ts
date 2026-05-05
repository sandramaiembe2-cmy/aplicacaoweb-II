import { pgTable, serial, varchar, integer, date } from 'drizzle-orm/pg-core'
import { temporadas } from './temporadas'

export const episodios = pgTable('episodios', {
  id: serial('id').primaryKey(),
  temporadaId: integer('temporada_id').references(() => temporadas.id),
  numero: integer('numero').notNull(),
  titulo: varchar('titulo', { length: 255 }),
  duracaoMin: integer('duracao_min'),
  dataExibicao: date('data_exibicao')
})