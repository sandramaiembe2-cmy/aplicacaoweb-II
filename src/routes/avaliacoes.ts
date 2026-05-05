import { Elysia, t } from 'elysia'
import { authMiddleware } from '../middlewares/auth'
import { avaliacoesController } from '../controller/avaliacoesController'

export const avaliacoesRoutes = new Elysia({ prefix: '/avaliacoes' })
  .use(authMiddleware)
  .get('/', async () => {
    return await avaliacoesController.getAll()
  })
  .get('/:id', async ({ params }) => {
    return await avaliacoesController.getById(Number(params.id))
  })
  .get('/usuario/:usuarioId', async ({ params }) => {
    return await avaliacoesController.getByUsuario(Number(params.usuarioId))
  })
  .post('/', async ({ body }) => {
    return await avaliacoesController.create(body)
  }, {
    body: t.Object({
      usuarioId: t.Number(),
      midiaId: t.Number(),
      tipoMidia: t.Union([t.Literal('filme'), t.Literal('serie')]),
      pontuacao: t.Number({ minimum: 1, maximum: 10 }),
      comentario: t.Optional(t.String())
    })
  })
  .put('/:id', async ({ params, body }) => {
    return await avaliacoesController.update(Number(params.id), body)
  }, {
    body: t.Object({
      pontuacao: t.Optional(t.Number({ minimum: 1, maximum: 10 })),
      comentario: t.Optional(t.String())
    })
  })
  .delete('/:id', async ({ params }) => {
    return await avaliacoesController.delete(Number(params.id))
  })