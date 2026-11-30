// src/models/auth/multi_account_role.model.ts
import { BaseEntity, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { Accounts } from './account.model';
import { Roles } from './role.model';

@Entity({ name: 'multi_account_role' })
export class MultiAccountRole extends BaseEntity {
    @PrimaryColumn({ type: 'uuid' })
    account_id: string;

    @PrimaryColumn({ type: 'uuid' })
    role_id: string;

    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;

    @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updated_at: Date;

    // ========== Relationships ==========

    // account là tài khoản của người dùng, liên kết với bảng account qua account_id
    @ManyToOne(() => Accounts, (account) => account.multiAccountRoles, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'account_id' })
    account: Accounts;

    // role là vai trò của người dùng, liên kết với bảng role qua role_id
    @ManyToOne(() => Roles, (role) => role.multiAccountRoles, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'role_id' })
    role: Roles;
}
