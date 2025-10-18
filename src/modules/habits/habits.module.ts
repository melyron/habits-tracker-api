import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Habit } from "./entities/habit.entity";
import { HabitLog } from "./entities/habit-log.entity";
import { HabitsService } from "./habits.service";
import { HabitsController, HabitLogsController, UserHabitsController } from "./habits.controller";

@Module({
    imports: [TypeOrmModule.forFeature([Habit, HabitLog])],
    controllers: [HabitsController, HabitLogsController, UserHabitsController],
    providers: [HabitsService],
})
export class HabitsModule {}