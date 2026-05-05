import { Elysia, t } from 'elysia'
import { authMiddleware } from '../middlewares/auth'
import { generosController } from '../controller/generosController'

export const generosRoutes = new Elysia({ prefix: '/generos' })
  .use(authMiddleware)
  .get('/', async () => {
    return await generosController.getAll()
  })
  .get('/:id', async ({ params }) => {
    return await generosController.getById(Number(params.id))
  })
  .post('/', async ({ body }) => {
    return await generosController.create(body)
  }, {
    body: t.Object({
      nome: t.String(),
      slug: t.String()
    })
  })
  .put('/:id', async ({ params, body }) => {
    return await generosController.update(Number(params.id), body)
  }, {
    body: t.Object({
      nome: t.Optional(t.String()),
      slug: t.Optional(t.String())
    })
  })
  .delete('/:id', async ({ params }) => {
    return await generosController.delete(Number(params.id))
  })