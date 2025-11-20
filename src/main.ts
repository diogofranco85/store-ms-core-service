import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { setupSwagger } from './config/swagger.config';
import { StageEnum } from './shared/enums/stage.enums';
import { HttpExceptionFilter } from './shared/filters/http-exception.filter';

const logger = new Logger("Bootstrap");

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get('PORT') ?? 3000;
  const serviceName = configService.get('SERVICE_NAME') ?? 'core';
  const stage = configService.get('STAGE') as StageEnum ?? 'local' as StageEnum;

  app.enableCors();

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    enableDebugMessages: true,
    errorHttpStatusCode: 422
  }));

  const { httpAdapter } = app.get(HttpAdapterHost);
  app.useGlobalFilters(new HttpExceptionFilter(httpAdapter));

  app.setGlobalPrefix(serviceName);

  if (stage !== StageEnum.PROD) {
    setupSwagger(app, configService);
  }

  await app.listen(port, () => logger.log(`${serviceName.toUpperCase()} is running on port ${port}`));
}
bootstrap().catch((error) => {
  logger.error(error.message, error.stack)
  process.exit(1);
});
