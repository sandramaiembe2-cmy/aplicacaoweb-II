import { Elysia, t } from 'elysia'
import { authMiddleware } from '../middlewares/auth'
import { temporadasController } from '../controller/temporadasController'

export const temporadasRoutes = new Elysia({ prefix: '/temporadas' })
  .use(authMiddleware)
  .get('/', async () => {
    return await temporadasController.getAll()
  })
  .get('/:id', async ({ params }) => {
    return await temporadasController.getById(Number(params.id))
  })
  .get('/serie/:serieId', async ({ params }) => {
    return await temporadasController.getBySerie(Number(params.serieId))
  })
  .post('/', async ({ body }) => {
    return await temporadasController.create(body)
  }, {
    body: t.Object({
      serieId: t.Number(),
      numero: t.Number(),
      titulo: t.Optional(t.String()),
      ano: t.Optional(t.Number())
    })
  })
  .put('/:id', async ({ params, body }) => {
    return await temporadasController.update(Number(params.id), body)
  }, {
    body: t.Object({
      numero: t.Optional(t.Number()),
      titulo: t.Optional(t.String()),
      ano: t.Optional(t.Number())
    })
  })
  .delete('/:id', async ({ params }) => {
    return await temporadasController.delete(Number(params.id))
  })