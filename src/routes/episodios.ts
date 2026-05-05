import { Elysia, t } from 'elysia'
import { authMiddleware } from '../middlewares/auth'
import { episodiosController } from '../controller/episodiosController'

export const episodiosRoutes = new Elysia({ prefix: '/episodios' })
  .use(authMiddleware)
  .get('/', async () => {
    return await episodiosController.getAll()
  })
  .get('/:id', async ({ params }) => {
    return await episodiosController.getById(Number(params.id))
  })
  .get('/temporada/:temporadaId', async ({ params }) => {
    return await episodiosController.getByTemporada(Number(params.temporadaId))
  })
  .post('/', async ({ body }) => {
    return await episodiosController.create(body)
  }, {
    body: t.Object({
      temporadaId: t.Number(),
      numero: t.Number(),
      titulo: t.Optional(t.String()),
      duracaoMin: t.Optional(t.Number()),
      dataExibicao: t.Optional(t.String())
    })
  })
  .put('/:id', async ({ params, body }) => {
    return await episodiosController.update(Number(params.id), body)
  }, {
    body: t.Object({
      numero: t.Optional(t.Number()),
      titulo: t.Optional(t.String()),
      duracaoMin: t.Optional(t.Number()),
      dataExibicao: t.Optional(t.String())
    })
  })
  .delete('/:id', async ({ params }) => {
    return await episodiosController.delete(Number(params.id))
  })