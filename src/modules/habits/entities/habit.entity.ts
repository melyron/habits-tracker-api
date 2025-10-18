import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, Index } from "typeorm";
import { User } from "../../users/user.entity";
import { HabitLog } from "./habit-log.entity";

@Entity({ name: "habits" })
export class Habit {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: "integer", name: "user_id" })
    @Index()
    userId!: number;

    @Column({ type: "varchar", length: 255 })
    name!: string;

    @Column({ type: "text", nullable: true })
    description?: string;

    @CreateDateColumn({ type: "timestamptz", default: () => "CURRENT_TIMESTAMP" })
    created_at!: Date;

    @UpdateDateColumn({ type: "timestamptz", nullable: true })
    updated_at?: Date;

    @ManyToOne(() => User, user => user.habits, { onDelete: "CASCADE", onUpdate: "CASCADE" })
    user!: User;

    @OneToMany(() => HabitLog, log => log.habit)
    logs!: HabitLog[];
}
