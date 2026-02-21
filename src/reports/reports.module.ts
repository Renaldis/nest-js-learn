import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportsController } from './reports.controller';
import { ReportsService } from './reports.service';
import { Report } from './report.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Report])], // mengimport Entity trus nanti otomatis bakal generate Repository
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}
