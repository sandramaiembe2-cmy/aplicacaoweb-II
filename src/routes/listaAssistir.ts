import { Elysia, t } from 'elysia'
import { authMiddleware } from '../middlewares/auth'
import { listaAssistirController } from '../controller/listaAssistirController'

export const listaAssistirRoutes = new Elysia({ prefix: '/lista' })
  .use(authMiddleware)
  .get('/', async () => {
    return await listaAssistirController.getAll()
  })
  .get('/:id', async ({ params }) => {
    return await listaAssistirController.getById(Number(params.id))
  })
  .get('/usuario/:usuarioId', async ({ params }) => {
    return await listaAssistirController.getByUsuario(Number(params.usuarioId))
  })
  .post('/', async ({ body }) => {
    return await listaAssistirController.create(body)
  }, {
    body: t.Object({
      usuarioId: t.Number(),
      midiaId: t.Number(),
      tipoMidia: t.Union([t.Literal('filme'), t.Literal('serie')]),
      status: t.Union([
        t.Literal('assistindo'),
        t.Literal('completo'),
        t.Literal('planejado'),
        t.Literal('abandonado')
      ])
    })
  })
  .put('/:id', async ({ params, body }) => {
    return await listaAssistirController.update(Number(params.id), body)
  }, {
    body: t.Object({
      status: t.Optional(t.Union([
        t.Literal('assistindo'),
        t.Literal('completo'),
        t.Literal('planejado'),
        t.Literal('abandonado')
      ]))
    })
  })
  .delete('/:id', async ({ params }) => {
    return await listaAssistirController.delete(Number(params.id))
  })