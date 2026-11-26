import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { Public } from './auth/public.decorator.js';
import { AppService } from './app.service';
import {
  BACKEND_STATE_MACHINES,
  describeAllStateMachines,
} from './common/state-machine/machines.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Public()
  @Get('health')
  health() { return { status: 'ok' }; }

  @Public()
  @Get('state-machines')
  getStateMachines() {
    return {
      machines: describeAllStateMachines(),
    };
  }

  @Public()
  @Get('state-machines/:name')
  getStateMachine(@Param('name') name: string) {
    const machine =
      BACKEND_STATE_MACHINES[name as keyof typeof BACKEND_STATE_MACHINES];
    if (!machine) {
      throw new NotFoundException(`Unknown state machine "${name}".`);
    }
    return machine.describe();
  }

  @Public()
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
