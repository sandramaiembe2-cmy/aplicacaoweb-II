const requiredEnvs = ['DATABASE_URL', 'JWT_SECRET', 'PORT'] as const

for (const key of requiredEnvs) {
  if (!Bun.env[key]) throw new Error(`Variável em falta: ${key}`)
}

export const env = {
  port: Number(Bun.env.PORT) || 3000,
  databaseUrl: Bun.env.DATABASE_URL!,
  jwtSecret: Bun.env.JWT_SECRET!,
  nodeEnv: Bun.env.NODE_ENV ?? 'development',
  isDev: Bun.env.NODE_ENV === 'development'
}