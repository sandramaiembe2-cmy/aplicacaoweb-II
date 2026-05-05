import { Elysia, t } from 'elysia'
import { jwt } from '@elysiajs/jwt'
import { authController } from '../controller/authController'
import { env } from '../config/env'

export const authRoutes = new Elysia({ prefix: '/auth' })
  .use(jwt({ name: 'jwt', secret: env.jwtSecret }))
  .post('/register', async ({ body }) => {
    return await authController.register(body)
  }, {
    body: t.Object({
      email: t.String({ format: 'email' }),
      nomeUsuario: t.String({ minLength: 3 }),
      senha: t.String({ minLength: 6 })
    })
  })
  .post('/login', async ({ body, jwt }) => {
    const resultado = await authController.login(body)

    if ('erro' in resultado) return resultado

    const token = await jwt.sign({
      id: resultado.id,
      email: resultado.email,
      nomeUsuario: resultado.nomeUsuario
    })

    return { token, usuario: resultado }
  }, {
    body: t.Object({
      email: t.String({ format: 'email' }),
      senha: t.String()
    })
  })