import { INestApplication, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export const setupSwagger = (app: INestApplication, configService: ConfigService) => {

  const logger = new Logger('Swagger Setup');
  logger.log('Initializing Swagger Setup');

  const serviceName = configService.get('SERVICE_NAME') ?? 'core';
  const port = configService.get('PORT') ?? '3000';

  const config = new DocumentBuilder()
    .setTitle('API')
    .setDescription('Hype Store - Core Service API')
    .setVersion('1.0')
    .addBearerAuth()
    .addServer(`http://localhost:${port}`, 'Local')
    .addServer(`https://api-hml,hypestore.ai`, 'Homolog')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(`/${serviceName}/docs`, app, document);
}