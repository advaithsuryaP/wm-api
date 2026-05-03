import { Module } from '@nestjs/common';
import { DecisionModelsService } from './decision-models.service';
import { DecisionModelsController } from './decision-models.controller';

@Module({
    controllers: [DecisionModelsController],
    providers: [DecisionModelsService]
})
export class DecisionModelsModule {}
