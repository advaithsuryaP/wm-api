import { Test, TestingModule } from '@nestjs/testing';
import { DecisionModelsController } from './decision-models.controller';
import { DecisionModelsService } from './decision-models.service';

describe('DecisionModelsController', () => {
    let controller: DecisionModelsController;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [DecisionModelsController],
            providers: [DecisionModelsService]
        }).compile();

        controller = module.get<DecisionModelsController>(DecisionModelsController);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
