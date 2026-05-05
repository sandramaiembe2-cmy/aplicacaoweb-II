import { db } from '../config/connection'
import { filmes } from '../db/schemas'
import { eq } from 'drizzle-orm'

export const filmesController = {
  async getAll() {
    return await db.select().from(filmes)
  },

  async getById(id: number) {
    const [filme] = await db.select().from(filmes).where(eq(filmes.id, id))
    if (!filme) return { erro: 'Filme não encontrado' }
    return filme
  },

  async create(data: typeof filmes.$inferInsert) {
    const [filme] = await db.insert(filmes).values(data).returning()
    return filme
  },

  async update(id: number, data: Partial<typeof filmes.$inferInsert>) {
    const [filme] = await db.update(filmes).set(data).where(eq(filmes.id, id)).returning()
    if (!filme) return { erro: 'Filme não encontrado' }
    return filme
  },

  async delete(id: number) {
    const [filme] = await db.delete(filmes).where(eq(filmes.id, id)).returning()
    if (!filme) return { erro: 'Filme não encontrado' }
    return { mensagem: 'Filme eliminado com sucesso' }
  }
}