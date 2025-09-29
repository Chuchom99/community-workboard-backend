import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@Controller('tasks')
export class TaskController {
  constructor(private taskService: TaskService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('contributor')
  @Post()
  create(
    @Body() body: { title: string; description: string },
    @Request() req: any,
  ) {
    return this.taskService.create(
      body.title,
      body.description,
      req.user.userId, 
    );
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('volunteer')
  @Get()
  getAll() {
    return this.taskService.findAll();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('contributor')
  @Get('my-posted-tasks')
  getMyTasks(@Request() req: any) {
    return this.taskService.findByUser(req.user!.userId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('contributor')
  @Get(':id/applications')
  getApplications(@Param('id') taskId: string) {
    return this.taskService.getApplications(taskId);
  }
}
