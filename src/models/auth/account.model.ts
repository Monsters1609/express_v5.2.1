// src/models/auth/account.model.ts
import {
    BaseEntity,
    BeforeInsert,
    Column,
    CreateDateColumn,
    Entity,
    OneToMany,
    OneToOne,
    PrimaryColumn,
    UpdateDateColumn,
} from 'typeorm';
import { v7 as uuidv7 } from 'uuid';
import { Profiles } from './profile.model';
import { SessionTokens } from './session_token.model';
import { MultiAccountRole } from './multi_account_role.model';

enum AccountStatus {
    ACTIVE = 'active', // trạng thái hoạt động
    INACTIVE = 'inactive', // trạng thái không hoạt động
    SUSPENDED = 'suspended', // trạng thái bị treo
    BUSYNESS = 'busyness', // trạng thái bận
}

enum ApprovalStatus {
    PENDING_PROFILE = 'pending_profile', // trạng thái chờ hồ sơ
    PENDING_APPROVAL = 'pending_approval', // trạng thái chờ phê duyệt
    ACTIVE = 'active', // trạng thái hoạt động
    REJECTED = 'rejected', // trạng thái bị từ chối
}

@Entity({ name: 'account' })
export class Accounts extends BaseEntity {
    // account_id (Primary Key)
    @PrimaryColumn({ type: 'uuid' })
    account_id: string;

    // phone_number là tài khoản đăng nhập, là duy nhất
    @Column({ type: 'varchar', length: 255, unique: true })
    phone_number: string;

    // password là mật khẩu đăng nhập, được mã hóa bằng bcrypt
    @Column({ type: 'varchar', length: 255 })
    password: string;

    // approval_status là trạng thái phê duyệt của tài khoản, có thể là pending_profile (chờ hồ sơ), pending_approval (chờ phê duyệt), active (đang hoạt động), rejected (bị từ chối)
    @Column({ type: 'enum', enum: ApprovalStatus, default: ApprovalStatus.PENDING_PROFILE })
    approval_status: ApprovalStatus;

    // status là trạng thái của tài khoản, có thể là active (đang hoạt động), inactive (không hoạt động), suspended (bị treo), busyness (bận)
    @Column({ type: 'enum', enum: AccountStatus, default: AccountStatus.INACTIVE })
    status: AccountStatus;

    // ========== 2FA Fields ==========

    // two_factor_secret: khóa bí mật base32 dùng để tạo mã TOTP (Authenticator)
    // Nullable vì người dùng chưa bật 2FA thì chưa có secret
    @Column({ type: 'varchar', length: 255, nullable: true })
    two_factor_secret: string | null;

    // two_factor_enabled: đánh dấu người dùng đã bật 2FA hay chưa
    // Chỉ true sau khi người dùng xác minh thành công mã đầu tiên
    @Column({ type: 'boolean', default: false })
    two_factor_enabled: boolean;

    // created_at là thời gian tạo tài khoản
    @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at: Date;

    // updated_at là thời gian cập nhật tài khoản gần nhất
    @UpdateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updated_at: Date;

    // ========== Relationships ==========

    // profile là thông tin hồ sơ của người dùng, liên kết với bảng profile qua account_id
    @OneToOne(() => Profiles, (profile) => profile.account, { cascade: true, onDelete: 'CASCADE' })
    profile: Profiles;

    // sessionTokens là danh sách các token phiên của người dùng, liên kết với bảng session_token qua account_id
    @OneToMany(() => SessionTokens, (sessionToken) => sessionToken.account, { cascade: true })
    sessionTokens: SessionTokens[];

    // multiAccountRoles là danh sách các vai trò của người dùng trong nhiều tài khoản, liên kết với bảng multi_account_role qua account_id
    @OneToMany(() => MultiAccountRole, (multiAccountRole) => multiAccountRole.account, { cascade: true })
    multiAccountRoles: MultiAccountRole[];

    @BeforeInsert()
    generate_account_id() {
        if (!this.account_id) {
            this.account_id = uuidv7();
        }
    }
}
