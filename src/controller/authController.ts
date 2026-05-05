import { db } from '../config/connection'
import { usuarios } from '../db/schemas'
import { eq } from 'drizzle-orm'
import bcrypt from 'bcryptjs'

export const authController = {
  async register(data: { email: string; nomeUsuario: string; senha: string }) {
    const existente = await db.select().from(usuarios)
      .where(eq(usuarios.email, data.email))

    if (existente.length) {
      return { erro: 'Email já registado' }
    }

    const senhaHash = await bcrypt.hash(data.senha, 10)

    const [usuario] = await db.insert(usuarios).values({
      email: data.email,
      nomeUsuario: data.nomeUsuario,
      senhaHash
    }).returning()

    const { senhaHash: _, ...resultado } = usuario
    return resultado
  },

  async login(data: { email: string; senha: string }) {
    const [usuario] = await db.select().from(usuarios)
      .where(eq(usuarios.email, data.email))

    if (!usuario) {
      return { erro: 'Email ou senha incorretos' }
    }

    const senhaValida = await bcrypt.compare(data.senha, usuario.senhaHash)

    if (!senhaValida) {
      return { erro: 'Email ou senha incorretos' }
    }

    const { senhaHash: _, ...resultado } = usuario
    return resultado
  }
}