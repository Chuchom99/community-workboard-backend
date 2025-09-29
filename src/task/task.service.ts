import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task } from './task.schema';
import { Application } from '../application/application.schema';

@Injectable()
export class TaskService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<Task>,
    @InjectModel(Application.name) private applicationModel: Model<Application>,
  ) {}

  async create(title: string, description: string, userId: string) {
    const task = new this.taskModel({ title, description, createdBy: userId });
    return task.save();
  }

  async findAll() {
    return this.taskModel.find().populate('createdBy', 'name').exec();
  }

  async findByUser(userId: string) {
    return this.taskModel.find({ createdBy: userId }).exec();
  }

  async getApplications(taskId: string) {
    return this.applicationModel.find({ taskId }).populate('userId', 'name').exec();
  }
}