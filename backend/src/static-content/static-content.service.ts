import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StaticContent } from './static-content.entity';

@Injectable()
export class StaticContentService {
  constructor(
    @InjectRepository(StaticContent)
    private readonly repo: Repository<StaticContent>,
  ) {}

  async findByKey(pageKey: string) {
    const entry = await this.repo.findOne({ where: { page_key: pageKey } });
    if (!entry) throw new NotFoundException(`No content for page: ${pageKey}`);
    return entry;
  }

  async upsert(pageKey: string, content: Record<string, unknown>) {
    let entry = await this.repo.findOne({ where: { page_key: pageKey } });
    if (entry) {
      entry.content = content;
    } else {
      entry = this.repo.create({ page_key: pageKey, content });
    }
    return this.repo.save(entry);
  }
}
