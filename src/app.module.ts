// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',    
      password: '1234',
      database: 'todo_db',  
      synchronize: true,     
    }),
    TasksModule,
  ],
})
export class AppModule {}
