import { Test, TestingModule } from '@nestjs/testing';
import { DecisionModelsService } from './decision-models.service';

describe('DecisionModelsService', () => {
    let service: DecisionModelsService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [DecisionModelsService]
        }).compile();

        service = module.get<DecisionModelsService>(DecisionModelsService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
