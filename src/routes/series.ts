import { Elysia, t } from 'elysia'
import { jwt } from '@elysiajs/jwt'
import { seriesController } from '../controller/seriesController'
import { env } from '../config/env'

export const seriesRoutes = new Elysia({ prefix: '/series' })
  .use(jwt({ name: 'jwt', secret: env.jwtSecret }))
  .onBeforeHandle(async ({ jwt, request, set }) => {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      set.status = 401
      return { erro: 'Token em falta' }
    }
    const token = authHeader.replace('Bearer ', '')
    const payload = await jwt.verify(token)
    if (!payload) {
      set.status = 401
      return { erro: 'Token inválido' }
    }
  })
  .get('/', async () => {
    return await seriesController.getAll()
  })
  .get('/:id', async ({ params }) => {
    return await seriesController.getById(Number(params.id))
  })
  .get('/:id/temporadas', async ({ params }) => {
    return await seriesController.getTemporadas(Number(params.id))
  })
  .get('/temporadas/:id/episodios', async ({ params }) => {
    return await seriesController.getEpisodios(Number(params.id))
  })
  .post('/', async ({ body }) => {
    return await seriesController.create(body)
  }, {
    body: t.Object({
      titulo: t.String(),
      sinopse: t.Optional(t.String()),
      anoLancamento: t.Optional(t.Number()),
      totalTemporadas: t.Optional(t.Number()),
      posterUrl: t.Optional(t.String())
    })
  })
  .put('/:id', async ({ params, body }) => {
    return await seriesController.update(Number(params.id), body)
  }, {
    body: t.Object({
      titulo: t.Optional(t.String()),
      sinopse: t.Optional(t.String()),
      anoLancamento: t.Optional(t.Number()),
      totalTemporadas: t.Optional(t.Number()),
      posterUrl: t.Optional(t.String())
    })
  })
  .delete('/:id', async ({ params }) => {
    return await seriesController.delete(Number(params.id))
  })