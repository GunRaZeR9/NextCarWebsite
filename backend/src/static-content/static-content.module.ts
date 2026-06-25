import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StaticContentController } from './static-content.controller';
import { StaticContentService } from './static-content.service';
import { StaticContent } from './static-content.entity';

@Module({
  imports: [TypeOrmModule.forFeature([StaticContent])],
  controllers: [StaticContentController],
  providers: [StaticContentService],
})
export class StaticContentModule {}
