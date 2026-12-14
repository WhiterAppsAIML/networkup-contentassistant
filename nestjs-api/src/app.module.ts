import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

import { PrismaModule } from './prisma/prisma.module';
import { VectorModule } from './vector/vector.module';
import { AiModule } from './ai/ai.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ContentModule } from './content/content.module';
import { LeadMagnetModule } from './lead-magnet/lead-magnet.module';
import { LibraryModule } from './library/library.module';
import { ScheduleModule } from './schedule/schedule.module';
import { FrameworkModule } from './framework/framework.module';
import { CtaModule } from './cta/cta.module';
import { RagModule } from './rag/rag.module';
import { QualityCheckModule } from './quality-check/quality-check.module';
import { RedisModule } from './redis/redis.module';
import { HealthModule } from './health/health.module';
import { LoggerModule } from './logger/logger.module';

import { TierRateLimitGuard } from './common/guards/tier-rate-limit.guard';
import { FirebaseAuthGuard } from './auth/guards/firebase-auth.guard';

import { APP_INTERCEPTOR } from '@nestjs/core';
import { BigIntSerializerInterceptor } from './common/interceptors/bigint-serializer.interceptor';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      cache: true,
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 100,
        },
      ],
    }),
    PrismaModule,
    VectorModule,
    AiModule,
    AuthModule,
    UserModule,
    ContentModule,
    LeadMagnetModule,
    LibraryModule,
    ScheduleModule,
    FrameworkModule,
    CtaModule,
    RagModule,
    QualityCheckModule,
    RedisModule,
    HealthModule,
    LoggerModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: APP_GUARD,
      useClass: FirebaseAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: TierRateLimitGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: BigIntSerializerInterceptor,
    },
  ],
})
export class AppModule { }