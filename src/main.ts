import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

const logger = new Logger("Bootstrap");

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  app.useGlobalPipes(new ValidationPipe({
    disableErrorMessages: configService.get('NODE_ENV') === 'production' ? false : true,
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    transformOptions: {
      enableImplicitConversion: true,
    },
    errorHttpStatusCode: 422
  }));

  const port = configService.get('PORT') ?? 3000;
  const serviceName = configService.get('SERVICE_NAME') ?? 'core';

  app.setGlobalPrefix(serviceName);
  await app.listen(port, () => logger.log(`${serviceName} is running on port ${port}`));
}
bootstrap().catch((error) => {
  logger.error(error.message, error.stack)
  process.exit(1);
});
