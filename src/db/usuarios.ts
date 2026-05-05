import { pgTable, serial, varchar, text, timestamp } from 'drizzle-orm/pg-core'

export const usuarios = pgTable('usuarios', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  nomeUsuario: varchar('nome_usuario', { length: 100 }).unique().notNull(),
  senhaHash: text('senha_hash').notNull(),
  criadoEm: timestamp('criado_em').defaultNow()
})