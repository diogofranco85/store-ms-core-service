import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from '../../src/modules/health/controllers/health.controller';

describe('Health Controller', () => {
  let controller: HealthController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [],
    }).compile();

    controller = app.get<HealthController>(HealthController);
  });

  describe('getHealth', () => {
    it('should return Health OK', () => {
      expect(controller.getHealth()).toEqual({ status: 'ok' });
    });
  });
});
