import { db } from '../config/connection'
import { series, temporadas, episodios } from '../db/schemas'
import { eq } from 'drizzle-orm'

export const seriesController = {
  async getAll() {
    return await db.select().from(series)
  },

  async getById(id: number) {
    const [serie] = await db.select().from(series).where(eq(series.id, id))
    if (!serie) return { erro: 'Série não encontrada' }
    return serie
  },

  async getTemporadas(serieId: number) {
    return await db.select().from(temporadas).where(eq(temporadas.serieId, serieId))
  },

  async getEpisodios(temporadaId: number) {
    return await db.select().from(episodios).where(eq(episodios.temporadaId, temporadaId))
  },

  async create(data: typeof series.$inferInsert) {
    const [serie] = await db.insert(series).values(data).returning()
    return serie
  },

  async update(id: number, data: Partial<typeof series.$inferInsert>) {
    const [serie] = await db.update(series).set(data).where(eq(series.id, id)).returning()
    if (!serie) return { erro: 'Série não encontrada' }
    return serie
  },

  async delete(id: number) {
    const [serie] = await db.delete(series).where(eq(series.id, id)).returning()
    if (!serie) return { erro: 'Série não encontrada' }
    return { mensagem: 'Série eliminada com sucesso' }
  }
}