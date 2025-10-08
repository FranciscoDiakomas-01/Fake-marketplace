import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new Logger('Markeplace-api'),
  });
  const config = new DocumentBuilder()
    .setTitle('Markplace API')
    .setDescription(
      'This is an API made for a simple fake marketplace operations',
    )
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  app.use(
    '/docs',
    apiReference({
      content: document,
      theme: 'kepler',
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
  console.log(
    `Acesse http://localhost:${process.env.PORT ?? 3000}/docs  para ver a documentação da API`,
  );
}
bootstrap();
