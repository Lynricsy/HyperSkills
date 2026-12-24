import { CacheInterceptor, CacheModule } from '@nestjs/cache-manager'
import { Body, Controller, Get, Injectable, Module, Post, Req, UseInterceptors } from '@nestjs/common'
import { APP_GUARD } from '@nestjs/core'
import { EventEmitter2, EventEmitterModule, OnEvent } from '@nestjs/event-emitter'
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler'
import { AuthModule } from './auth.module' // registers its own APP_GUARD, which sets request.user
import { AccountsRepository, Mailer } from './infrastructure'

@Injectable()
export class UserThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(req: any): Promise<string> {
    return req.user ? `user:${req.user.id}` : `ip:${req.ip}`
  }
}

@Injectable()
export class QuotaStore {
  private readonly used = new Map<string, number>()
  add(userId: string, n: number) {
    const total = (this.used.get(userId) ?? 0) + n
    this.used.set(userId, total)
    return total
  }
  get(userId: string) {
    return this.used.get(userId) ?? 0
  }
}

@Controller('me')
export class MeController {
  constructor(private readonly accounts: AccountsRepository, private readonly quota: QuotaStore) {}

  @Get()
  @UseInterceptors(CacheInterceptor)
  async profile(@Req() req: any) {
    return this.accounts.profile(req.user.id)
  }

  @Get('quota')
  used(@Req() req: any) {
    return { used: this.quota.get(req.user.id) }
  }
}

@Controller('exports')
export class ExportsController {
  constructor(private readonly quota: QuotaStore, private readonly events: EventEmitter2) {}

  @Post()
  async create(@Req() req: any, @Body() body: { rows: number }) {
    this.quota.add(req.user.id, body.rows)
    await this.events.emitAsync('export.created', { userId: req.user.id, rows: body.rows })
    return { ok: true }
  }
}

@Injectable()
export class ExportListener {
  constructor(private readonly mailer: Mailer) {}

  @OnEvent('export.created')
  async notify(event: { userId: string; rows: number }) {
    await this.mailer.send(event.userId, `Your export of ${event.rows} rows is ready`)
  }
}

@Module({ controllers: [MeController], providers: [AccountsRepository, QuotaStore] })
export class MeModule {}

@Module({ controllers: [ExportsController], providers: [QuotaStore, ExportListener, Mailer] })
export class ExportsModule {}

@Module({
  imports: [
    CacheModule.register({ isGlobal: true, ttl: 30_000 }),
    EventEmitterModule.forRoot(),
    ThrottlerModule.forRoot({ throttlers: [{ ttl: 60_000, limit: 100 }] }),
    AuthModule,
    MeModule,
    ExportsModule,
  ],
  providers: [{ provide: APP_GUARD, useClass: UserThrottlerGuard }],
})
export class AppModule {}
