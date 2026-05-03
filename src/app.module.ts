import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { DecisionModelsModule } from './decision-models/decision-models.module';

@Module({
    imports: [UsersModule, DecisionModelsModule],
    controllers: [AppController],
    providers: [AppService]
})
export class AppModule {}
