import { Injectable } from '@nestjs/common';
import { CreateDecisionModelDto } from './dto/create-decision-model.dto';
import { UpdateDecisionModelDto } from './dto/update-decision-model.dto';

@Injectable()
export class DecisionModelsService {
    create(createDecisionModelDto: CreateDecisionModelDto) {
        return 'This action adds a new decisionModel';
    }

    findAll() {
        return `This action returns all decisionModels`;
    }

    findOne(id: number) {
        return `This action returns a #${id} decisionModel`;
    }

    update(id: number, updateDecisionModelDto: UpdateDecisionModelDto) {
        return `This action updates a #${id} decisionModel`;
    }

    remove(id: number) {
        return `This action removes a #${id} decisionModel`;
    }
}
