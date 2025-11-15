import { BadRequestException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { AiService } from './ai.service';

// import Groq from 'groq-sdk';

class Groq {
  chat = {
    completions: {
      create: async () => {},
    },
  };
}

// Mock Groq SDK
jest.mock('groq-sdk', () => {
  return {
    __esModule: true,
    default: class MockGroq {
      chat = {
        completions: {
          create: jest.fn(),
        },
      };
    },
  };
});

describe('AiService', () => {
  let service: AiService;
  let mockGroqClient: any;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AiService],
    }).compile();

    service = module.get<AiService>(AiService);

    // Access the mocked client instance
    const groqInstance = (service as any).client;
    mockGroqClient = groqInstance.chat.completions;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // ---------------------------
  // UTILITIES
  // ---------------------------

  describe('ensureContent', () => {
    it('should remove code fences and trim content', () => {
      const raw = '```json\n{ "a": 1 }\n```';
      const cleaned = (service as any).ensureContent(raw);
      expect(cleaned).toBe('{ "a": 1 }');
    });

    it('should throw if raw is empty', () => {
      expect(() => (service as any).ensureContent(null)).toThrow(
        BadRequestException,
      );
    });
  });

  describe('parseJson', () => {
    it('should parse valid JSON', () => {
      const json = (service as any).parseJson('{ "a": 1 }');
      expect(json).toEqual({ a: 1 });
    });

    it('should throw on invalid JSON', () => {
      expect(() => (service as any).parseJson('{ a: 1 }')).toThrow(
        BadRequestException,
      );
    });
  });

  // ---------------------------
  // retryLLMRequest
  // ---------------------------

  describe('retryLLMRequest', () => {
    it('should return content on first success', async () => {
      mockGroqClient.create.mockResolvedValueOnce({
        choices: [{ message: { content: 'Hello' } }],
      });

      const result = await (service as any).retryLLMRequest([]);
      expect(result).toBe('Hello');
    });

    it('should retry three times and throw if all retry fail', async () => {
      mockGroqClient.create.mockRejectedValue(new Error('fail'));

      await expect((service as any).retryLLMRequest([], 3)).rejects.toThrow(
        'LLM failed after 3 attempts',
      );
    });
  });

  // ---------------------------
  // tryModels (fallback models)
  // ---------------------------

  describe('tryModels', () => {
    it('should return result from first working model', async () => {
      mockGroqClient.create.mockResolvedValueOnce({
        choices: [{ message: { content: 'OK' } }],
      });

      const result = await (service as any).tryModels([], ['m1', 'm2']);
      expect(result).toBe('OK');
    });

    it('should fallback to next model if first fails', async () => {
      mockGroqClient.create
        .mockRejectedValueOnce(new Error('fail m1'))
        .mockResolvedValueOnce({
          choices: [{ message: { content: 'MODEL2-OK' } }],
        });

      const result = await (service as any).tryModels([], ['m1', 'm2']);
      expect(result).toBe('MODEL2-OK');
    });

    it('should throw if all models fail', async () => {
      mockGroqClient.create.mockRejectedValue(new Error('fail'));

      await expect((service as any).tryModels([], ['m1'], 2)).rejects.toThrow(
        'All models failed (m1): fail',
      );
    });
  });

  // ---------------------------
  // MAIN FUNCTIONS
  // ---------------------------

  describe('summarize', () => {
    it('should summarize text', async () => {
      mockGroqClient.create.mockResolvedValueOnce({
        choices: [{ message: { content: 'Summary result' } }],
      });

      const result = await service.summarize('Some long text');
      expect(result.summary).toBe('Summary result');
    });
  });

  describe('extract', () => {
    it('should extract fields', async () => {
      mockGroqClient.create.mockResolvedValueOnce({
        choices: [{ message: { content: '{"data": {"name": "Maruf"}}' } }],
      });

      const result = await service.extract('My name is Maruf', ['name']);

      expect(result).toEqual({ data: { name: 'Maruf' } });
    });
  });

  describe('classify', () => {
    it('should classify text', async () => {
      mockGroqClient.create.mockResolvedValueOnce({
        choices: [
          {
            message: {
              content: '{"label":"positive", "confidence":"0.92"}',
            },
          },
        ],
      });

      const result = await service.classify('Great job!', [
        'positive',
        'negative',
      ]);

      expect(result).toEqual({
        label: 'positive',
        confidence: '0.92',
      });
    });
  });

  describe('translate', () => {
    it('should translate text', async () => {
      mockGroqClient.create.mockResolvedValueOnce({
        choices: [
          {
            message: { content: '{"translated": "Hola"}' },
          },
        ],
      });

      const result = await service.translate('Hello', 'Spanish');
      expect(result.translated).toBe('Hola');
    });
  });

  describe('tone', () => {
    it('should rewrite tone', async () => {
      mockGroqClient.create.mockResolvedValueOnce({
        choices: [
          {
            message: { content: '{"rewritten": "Good evening"}' },
          },
        ],
      });

      const result = await service.tone('Hey bro', 'formal');
      expect(result.rewritten).toBe('Good evening');
    });
  });
});
