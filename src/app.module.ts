import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InfluencerModule } from './influencer/influencer.module';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { GuidModule } from './guid/guid.module';
import { GuidController } from './guid/guid.controller';
import { InstagramModule } from './instagram/instagram.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { DashboardModule } from './dashboard/dashboard.module';



@Module({
  imports: [
    //MongooseModule.forRoot('mongodb+srv://technotopsolutions_db_user:kT5vjYp7uJX1rvG9@cluster0.ibqc8gx.mongodb.net/InfluencerApp?retryWrites=true&w=majority&appName=Cluster0'),
    MongooseModule.forRoot('mongodb+srv://shadablm30:zfHCix5ErC1P7auw@cluster0.0loykdg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'),
    // MongooseModule.forRoot('mongodb://127.0.0.1:27017/InfluencerApp'),
    InfluencerModule,
    AuthModule,
    GuidModule,
    InstagramModule,
   
      // ServeStaticModule to serve uploads folder
    ServeStaticModule.forRoot({
    rootPath: join(process.cwd(), 'uploads'), // 👈 project root ka uploads
    serveRoot: '/uploads',
    }),
   
      DashboardModule,

    ],
    
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
