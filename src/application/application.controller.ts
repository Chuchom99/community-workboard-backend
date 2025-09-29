import {
  Controller,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApplicationService } from './application.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@Controller('tasks')
export class ApplicationController {
  constructor(private applicationService: ApplicationService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('volunteer')
  @Post(':id/apply')
  apply(
    @Param('id') taskId: string,
    @Body() body: { message: string },
    @Request() req: any,
  ) {
    return this.applicationService.apply(
      taskId,
      req.user!.userId,
      body.message,
    );
  }
}
