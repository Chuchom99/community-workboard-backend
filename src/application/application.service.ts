import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Application } from './application.schema';

@Injectable()
export class ApplicationService {
  constructor(
    @InjectModel(Application.name) private applicationModel: Model<Application>,
  ) {}

  async apply(taskId: string, userId: string, message: string) {
    const application = new this.applicationModel({ taskId, userId, message });
    return application.save();
  }
}
