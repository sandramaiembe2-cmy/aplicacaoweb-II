import { db } from '../config/connection'
import { avaliacoes } from '../db/schemas'
import { eq } from 'drizzle-orm'

export const avaliacoesController = {
  async getAll() {
    return await db.select().from(avaliacoes)
  },

  async getById(id: number) {
    const [avaliacao] = await db.select().from(avaliacoes).where(eq(avaliacoes.id, id))
    if (!avaliacao) return { erro: 'Avaliação não encontrada' }
    return avaliacao
  },

  async getByUsuario(usuarioId: number) {
    return await db.select().from(avaliacoes).where(eq(avaliacoes.usuarioId, usuarioId))
  },

  async create(data: typeof avaliacoes.$inferInsert) {
    const [avaliacao] = await db.insert(avaliacoes).values(data).returning()
    return avaliacao
  },

  async update(id: number, data: Partial<typeof avaliacoes.$inferInsert>) {
    const [avaliacao] = await db.update(avaliacoes).set(data).where(eq(avaliacoes.id, id)).returning()
    if (!avaliacao) return { erro: 'Avaliação não encontrada' }
    return avaliacao
  },

  async delete(id: number) {
    const [avaliacao] = await db.delete(avaliacoes).where(eq(avaliacoes.id, id)).returning()
    if (!avaliacao) return { erro: 'Avaliação não encontrada' }
    return { mensagem: 'Avaliação eliminada com sucesso' }
  }
}