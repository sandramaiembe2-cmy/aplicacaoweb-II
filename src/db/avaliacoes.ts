import { pgTable, serial, varchar, text, integer, timestamp } from 'drizzle-orm/pg-core'
import { usuarios } from './usuarios'

export const avaliacoes = pgTable('avaliacoes', {
  id: serial('id').primaryKey(),
  usuarioId: integer('usuario_id').references(() => usuarios.id),
  midiaId: integer('midia_id').notNull(),
  tipoMidia: varchar('tipo_midia', { length: 10 }),
  pontuacao: integer('pontuacao'),
  comentario: text('comentario'),
  criadoEm: timestamp('criado_em').defaultNow()
})