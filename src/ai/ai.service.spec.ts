import { AiService } from './ai.service';

describe('AiService', () => {
  let service: AiService;

  beforeEach(() => {
    service = new AiService();
  });

  it('should return a summary', async () => {
    const result = await service.summarize('Hello world');
    expect(result).toEqual({ summary: 'dummy summary' });
  });
});
