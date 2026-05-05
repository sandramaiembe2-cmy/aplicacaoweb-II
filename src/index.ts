import { Elysia } from 'elysia'
import { env } from './config/env'
import { db } from './config/connection'
import { sql } from 'drizzle-orm'
import { authRoutes } from './routes/auth'
import { seriesRoutes } from './routes/series'
import { generosRoutes } from './routes/generos'
import { temporadasRoutes } from './routes/temporadas'
import { episodiosRoutes } from './routes/episodios'
import { avaliacoesRoutes } from './routes/avaliacoes'
import { listaAssistirRoutes } from './routes/listaAssistir'

const app = new Elysia()
  .get('/health', async () => {
    try {
      await db.execute(sql`SELECT 1`)
      return { status: 'ok', db: 'ligado' }
    } catch (error) {
      return { status: 'error', db: 'desligado' }
    }
  })
  .use(authRoutes)
  .use(seriesRoutes)
  .use(generosRoutes)
  .use(temporadasRoutes)
  .use(episodiosRoutes)
  .use(avaliacoesRoutes)
  .use(listaAssistirRoutes)
  .listen(env.port)

console.log(`O servidor está rodando em http://localhost:${env.port}`)