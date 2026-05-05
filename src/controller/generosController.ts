import { db } from '../config/connection'
import { generos } from '../db/schemas'
import { eq } from 'drizzle-orm'

export const generosController = {
  async getAll() {
    return await db.select().from(generos)
  },

  async getById(id: number) {
    const [genero] = await db.select().from(generos).where(eq(generos.id, id))
    if (!genero) return { erro: 'Género não encontrado' }
    return genero
  },

  async create(data: typeof generos.$inferInsert) {
    const [genero] = await db.insert(generos).values(data).returning()
    return genero
  },

  async update(id: number, data: Partial<typeof generos.$inferInsert>) {
    const [genero] = await db.update(generos).set(data).where(eq(generos.id, id)).returning()
    if (!genero) return { erro: 'Género não encontrado' }
    return genero
  },

  async delete(id: number) {
    const [genero] = await db.delete(generos).where(eq(generos.id, id)).returning()
    if (!genero) return { erro: 'Género não encontrado' }
    return { mensagem: 'Género eliminado com sucesso' }
  }
}