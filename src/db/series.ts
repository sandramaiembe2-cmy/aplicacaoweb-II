import { pgTable, serial, varchar, text, integer, timestamp } from 'drizzle-orm/pg-core'

export const series = pgTable('series', {
  id: serial('id').primaryKey(),
  titulo: varchar('titulo', { length: 255 }).notNull(),
  sinopse: text('sinopse'),
  anoLancamento: integer('ano_lancamento'),
  totalTemporadas: integer('total_temporadas'),
  posterUrl: text('poster_url'),
  criadoEm: timestamp('criado_em').defaultNow()
})