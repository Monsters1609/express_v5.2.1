// src/models/auth/role.model.ts
import {
    BaseEntity,
    BeforeInsert,
    Column,
    CreateDateColumn,
    Entity,
    OneToMany,
    PrimaryColumn,
    UpdateDateColumn,
} from 'typeorm';
import { v7 as uuidv7 } from 'uuid';
import { MultiAccountRole } from './multi_account_role.model';

@Entity({ name: 'role' })
export class Roles extends BaseEntity {
    // role_id (Primary Key)
    @PrimaryColumn({ type: 'uuid' })
    role_id: string;

    // role_name là tên của vai trò
    @Column({ type: 'varchar', length: 255 })
    role_name: string;

    // role_description là mô tả của vai trò
    @Column({ type: 'varchar', length: 255, nullable: true })
    role_description: string | null;

    // role_code là mã của vai trò
    @Column({ type: 'varchar', length: 255, unique: true })
    role_code: string;

    // created_at là thời gian tạo vai trò
    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;

    // updated_at là thời gian cập nhật vai trò gần nhất
    @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updated_at: Date;

    // ========== Relationships ==========

    // multiAccountRoles là danh sách các vai trò của người dùng trong nhiều tài khoản, liên kết với bảng multi_account_role qua role_id
    @OneToMany(() => MultiAccountRole, (multiAccountRole) => multiAccountRole.role_id, { cascade: true })
    multiAccountRoles: MultiAccountRole[];

    @BeforeInsert()
    generate_role_id() {
        if (!this.role_id) {
            this.role_id = uuidv7();
        }
    }
}
