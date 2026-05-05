import { pgTable, serial, varchar, integer, timestamp } from 'drizzle-orm/pg-core'
import { usuarios } from './usuarios'

export const listaAssistir = pgTable('lista_assistir', {
  id: serial('id').primaryKey(),
  usuarioId: integer('usuario_id').references(() => usuarios.id),
  midiaId: integer('midia_id').notNull(),
  tipoMidia: varchar('tipo_midia', { length: 10 }),
  status: varchar('status', { length: 20 }),
  adicionadoEm: timestamp('adicionado_em').defaultNow()
})