import { Module } from '@nestjs/common';
import { GuidController } from './guid.controller';

@Module({
    controllers: [GuidController],
})
export class GuidModule {}
