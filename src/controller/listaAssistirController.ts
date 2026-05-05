import { db } from '../config/connection'
import { listaAssistir } from '../db/schemas'
import { eq } from 'drizzle-orm'

export const listaAssistirController = {
  async getAll() {
    return await db.select().from(listaAssistir)
  },

  async getById(id: number) {
    const [item] = await db.select().from(listaAssistir).where(eq(listaAssistir.id, id))
    if (!item) return { erro: 'Item não encontrado' }
    return item
  },

  async getByUsuario(usuarioId: number) {
    return await db.select().from(listaAssistir).where(eq(listaAssistir.usuarioId, usuarioId))
  },

  async create(data: typeof listaAssistir.$inferInsert) {
    const [item] = await db.insert(listaAssistir).values(data).returning()
    return item
  },

  async update(id: number, data: Partial<typeof listaAssistir.$inferInsert>) {
    const [item] = await db.update(listaAssistir).set(data).where(eq(listaAssistir.id, id)).returning()
    if (!item) return { erro: 'Item não encontrado' }
    return item
  },

  async delete(id: number) {
    const [item] = await db.delete(listaAssistir).where(eq(listaAssistir.id, id)).returning()
    if (!item) return { erro: 'Item não encontrado' }
    return { mensagem: 'Item removido da lista com sucesso' }
  }
}