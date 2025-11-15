import { Test, TestingModule } from '@nestjs/testing';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';

describe('AiController', () => {
  let controller: AiController;
  let service: AiService;

  const mockAiService = {
    summarize: jest.fn().mockResolvedValue('summary'),
    extract: jest.fn().mockResolvedValue({}),
    classify: jest.fn().mockResolvedValue('label'),
    translate: jest.fn().mockResolvedValue('translated text'),
    tone: jest.fn().mockResolvedValue('tone result'),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AiController],
      providers: [
        {
          provide: AiService,
          useValue: mockAiService,
        },
      ],
    }).compile();

    controller = module.get<AiController>(AiController);
    service = module.get<AiService>(AiService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call summarize', async () => {
    await controller.summarize({ text: 'hello' });
    expect(service.summarize).toHaveBeenCalledWith('hello');
  });

  it('should call extract', async () => {
    await controller.extract({ text: 'hello', fields: ['name'] });
    expect(service.extract).toHaveBeenCalledWith('hello', ['name']);
  });

  it('should call classify', async () => {
    await controller.classify({ text: 'hello', labels: ['A', 'B'] });
    expect(service.classify).toHaveBeenCalledWith('hello', ['A', 'B']);
  });

  it('should call translate', async () => {
    await controller.translate({ text: 'hello', language: 'bn' });
    expect(service.translate).toHaveBeenCalledWith('hello', 'bn');
  });

  it('should call tone', async () => {
    await controller.tone({ text: 'hello', tone: 'formal' });
    expect(service.tone).toHaveBeenCalledWith('hello', 'formal');
  });
});
