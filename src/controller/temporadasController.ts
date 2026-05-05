import { db } from '../config/connection'
import { temporadas } from '../db/schemas'
import { eq } from 'drizzle-orm'

export const temporadasController = {
  async getAll() {
    return await db.select().from(temporadas)
  },

  async getById(id: number) {
    const [temporada] = await db.select().from(temporadas).where(eq(temporadas.id, id))
    if (!temporada) return { erro: 'Temporada não encontrada' }
    return temporada
  },

  async getBySerie(serieId: number) {
    return await db.select().from(temporadas).where(eq(temporadas.serieId, serieId))
  },

  async create(data: typeof temporadas.$inferInsert) {
    const [temporada] = await db.insert(temporadas).values(data).returning()
    return temporada
  },

  async update(id: number, data: Partial<typeof temporadas.$inferInsert>) {
    const [temporada] = await db.update(temporadas).set(data).where(eq(temporadas.id, id)).returning()
    if (!temporada) return { erro: 'Temporada não encontrada' }
    return temporada
  },

  async delete(id: number) {
    const [temporada] = await db.delete(temporadas).where(eq(temporadas.id, id)).returning()
    if (!temporada) return { erro: 'Temporada não encontrada' }
    return { mensagem: 'Temporada eliminada com sucesso' }
  }
}