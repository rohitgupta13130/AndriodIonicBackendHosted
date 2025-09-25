import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { MongooseModule } from '@nestjs/mongoose';
import { InstagramController } from './instagram.controller';
import { InstagramService } from './instagram.service';
import { Influencer, InfluencerSchema } from '../schemas/influencer.schema';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    HttpModule,
    MongooseModule.forFeature([{ name: Influencer.name, schema: InfluencerSchema }]),
    JwtModule.register({
      secret: 'mySecretKey123', 
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [InstagramController],
  providers: [InstagramService],
})
export class InstagramModule {}
