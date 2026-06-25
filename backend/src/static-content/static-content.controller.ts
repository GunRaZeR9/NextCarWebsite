import { Controller, Get, Put, Param, Body, UseGuards } from '@nestjs/common';
import { StaticContentService } from './static-content.service';
import { JwtGuard } from '../auth/jwt.guard';

@Controller('content')
export class StaticContentController {
  constructor(private readonly service: StaticContentService) {}

  @Get(':pageKey')
  findOne(@Param('pageKey') pageKey: string) {
    return this.service.findByKey(pageKey);
  }

  @Put(':pageKey')
  @UseGuards(JwtGuard)
  upsert(@Param('pageKey') pageKey: string, @Body() body: { content: Record<string, unknown> }) {
    return this.service.upsert(pageKey, body.content);
  }
}
