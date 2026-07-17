import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from '../auth/auth.module';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TeamEntity } from './entities/team.entity';
import { TeamsController } from './controllers/teams.controller';
import { TeamsRepository } from './repositories/teams.repository';
import { TeamsService } from './services/teams.service';

@Module({
  imports: [TypeOrmModule.forFeature([TeamEntity]), AuthModule],
  controllers: [TeamsController],
  providers: [TeamsRepository, TeamsService, JwtAuthGuard],
  exports: [TeamsRepository, TeamsService],
})
export class TeamsModule {}
