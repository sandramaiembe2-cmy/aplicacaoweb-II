import { db } from '../config/connection'
import { episodios } from '../db/schemas'
import { eq } from 'drizzle-orm'

export const episodiosController = {
  async getAll() {
    return await db.select().from(episodios)
  },

  async getById(id: number) {
    const [episodio] = await db.select().from(episodios).where(eq(episodios.id, id))
    if (!episodio) return { erro: 'Episódio não encontrado' }
    return episodio
  },

  async getByTemporada(temporadaId: number) {
    return await db.select().from(episodios).where(eq(episodios.temporadaId, temporadaId))
  },

  async create(data: typeof episodios.$inferInsert) {
    const [episodio] = await db.insert(episodios).values(data).returning()
    return episodio
  },

  async update(id: number, data: Partial<typeof episodios.$inferInsert>) {
    const [episodio] = await db.update(episodios).set(data).where(eq(episodios.id, id)).returning()
    if (!episodio) return { erro: 'Episódio não encontrado' }
    return episodio
  },

  async delete(id: number) {
    const [episodio] = await db.delete(episodios).where(eq(episodios.id, id)).returning()
    if (!episodio) return { erro: 'Episódio não encontrado' }
    return { mensagem: 'Episódio eliminado com sucesso' }
  }
}