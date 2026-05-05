import { Elysia } from 'elysia'
import { jwt } from '@elysiajs/jwt'
import { bearer } from '@elysiajs/bearer'
import { env } from '../config/env'

export const authMiddleware = new Elysia({ name: 'auth' })
  .use(jwt({ name: 'jwt', secret: env.jwtSecret }))
  .use(bearer())
  .onBeforeHandle(async ({ jwt, bearer, set }) => {
    if (!bearer) {
      set.status = 401
      return { erro: 'Token em falta' }
    }

    const payload = await jwt.verify(bearer)

    if (!payload) {
      set.status = 401
      return { erro: 'Token inválido' }
    }
  })