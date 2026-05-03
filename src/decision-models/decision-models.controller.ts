import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DecisionModelsService } from './decision-models.service';
import { CreateDecisionModelDto } from './dto/create-decision-model.dto';
import { UpdateDecisionModelDto } from './dto/update-decision-model.dto';

@Controller('decision-models')
export class DecisionModelsController {
    constructor(private readonly decisionModelsService: DecisionModelsService) {}

    @Post()
    create(@Body() createDecisionModelDto: CreateDecisionModelDto) {
        return this.decisionModelsService.create(createDecisionModelDto);
    }

    @Get()
    findAll() {
        return this.decisionModelsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.decisionModelsService.findOne(+id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateDecisionModelDto: UpdateDecisionModelDto) {
        return this.decisionModelsService.update(+id, updateDecisionModelDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.decisionModelsService.remove(+id);
    }
}
