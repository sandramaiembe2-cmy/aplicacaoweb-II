CREATE TABLE "avaliacoes" (
	"id" serial PRIMARY KEY NOT NULL,
	"usuario_id" integer,
	"midia_id" integer NOT NULL,
	"tipo_midia" varchar(10),
	"pontuacao" integer,
	"comentario" text,
	"criado_em" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "episodios" (
	"id" serial PRIMARY KEY NOT NULL,
	"temporada_id" integer,
	"numero" integer NOT NULL,
	"titulo" varchar(255),
	"duracao_min" integer,
	"data_exibicao" date
);
--> statement-breakpoint
CREATE TABLE "filmes" (
	"id" serial PRIMARY KEY NOT NULL,
	"titulo" varchar(255) NOT NULL,
	"sinopse" text,
	"ano_lancamento" integer,
	"duracao_min" integer,
	"poster_url" text,
	"criado_em" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "generos" (
	"id" serial PRIMARY KEY NOT NULL,
	"nome" varchar(100) NOT NULL,
	"slug" varchar(100) NOT NULL,
	CONSTRAINT "generos_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "lista_assistir" (
	"id" serial PRIMARY KEY NOT NULL,
	"usuario_id" integer,
	"midia_id" integer NOT NULL,
	"tipo_midia" varchar(10),
	"status" varchar(20),
	"adicionado_em" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "midia_generos" (
	"id" serial PRIMARY KEY NOT NULL,
	"midia_id" integer NOT NULL,
	"tipo_midia" varchar(10),
	"genero_id" integer
);
--> statement-breakpoint
CREATE TABLE "usuarios" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" varchar(255) NOT NULL,
	"nome_usuario" varchar(100) NOT NULL,
	"senha_hash" text NOT NULL,
	"criado_em" timestamp DEFAULT now(),
	CONSTRAINT "usuarios_email_unique" UNIQUE("email"),
	CONSTRAINT "usuarios_nome_usuario_unique" UNIQUE("nome_usuario")
);
--> statement-breakpoint
CREATE TABLE "series" (
	"id" serial PRIMARY KEY NOT NULL,
	"titulo" varchar(255) NOT NULL,
	"sinopse" text,
	"ano_lancamento" integer,
	"total_temporadas" integer,
	"poster_url" text,
	"criado_em" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "temporadas" (
	"id" serial PRIMARY KEY NOT NULL,
	"serie_id" integer,
	"numero" integer NOT NULL,
	"titulo" varchar(255),
	"ano" integer
);
--> statement-breakpoint
ALTER TABLE "avaliacoes" ADD CONSTRAINT "avaliacoes_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "episodios" ADD CONSTRAINT "episodios_temporada_id_temporadas_id_fk" FOREIGN KEY ("temporada_id") REFERENCES "public"."temporadas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lista_assistir" ADD CONSTRAINT "lista_assistir_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "midia_generos" ADD CONSTRAINT "midia_generos_genero_id_generos_id_fk" FOREIGN KEY ("genero_id") REFERENCES "public"."generos"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "temporadas" ADD CONSTRAINT "temporadas_serie_id_series_id_fk" FOREIGN KEY ("serie_id") REFERENCES "public"."series"("id") ON DELETE no action ON UPDATE no action;