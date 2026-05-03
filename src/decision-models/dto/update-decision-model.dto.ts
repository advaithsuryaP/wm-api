import { PartialType } from '@nestjs/mapped-types';
import { CreateDecisionModelDto } from './create-decision-model.dto';

export class UpdateDecisionModelDto extends PartialType(CreateDecisionModelDto) {}
