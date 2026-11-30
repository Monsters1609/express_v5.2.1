// src/modules/profile/profile.service.ts
import { auth_db_source } from '../../configs';
import { Accounts, Profiles } from '../../models';
import { CompleteProfileDto, UpdateProfileRequest } from './profile.dto';
import { ApprovalStatus, UpdateProfileResponse } from './profile.types';

export class ProfileService {
    private profileRepo = auth_db_source.getRepository(Profiles);
    private accountRepo = auth_db_source.getRepository(Accounts);

    public async completeProfile(accountId: string, body: CompleteProfileDto): Promise<{ message: string }> {
        try {
            // 1. Tìm account
            const account = await this.accountRepo.findOneBy({ account_id: accountId });
            if (!account) throw new Error('Tài khoản không tồn tại');

            // 2. Tạo profile
            const profile = new Profiles();
            profile.account_id = accountId;
            profile.full_name = body.full_name;
            profile.gender = body.gender || 'other'; // Fallback nếu undefined
            profile.date_of_birth = body.date_of_birth || '2000-01-01'; // Fallback
            profile.address = body.address || '';
            profile.email = body.email || '';
            profile.avatar_url = body.avatar_url || null;

            // Cố tình log ra để xem dữ liệu trước khi lưu
            console.log('Dữ liệu Profile chuẩn bị lưu:', profile);

            await this.profileRepo.save(profile);

            // 3. Update account status
            account.approval_status = ApprovalStatus.PENDING_APPROVAL; // Dùng Enum cho chuẩn
            await this.accountRepo.save(account);

            return { message: 'Gửi hồ sơ thành công, vui lòng chờ Admin duyệt' };
        } catch (error: any) {
            // IN RA LỖI THẬT SỰ Ở TERMINAL
            console.error('LỖI KHI CẬP NHẬT PROFILE:', error);

            // Ném lỗi ra cho Controller bắt
            throw error;
        }
    }

    async updateProfile(accountId: string, body: UpdateProfileRequest): Promise<UpdateProfileResponse> {
        // 1) Tìm account
        const account = await this.accountRepo.findOne({ where: { account_id: accountId } });
        if (!account) {
            const err: any = new Error('Không tìm thấy tài khoản');
            err.status = 404;
            err.reasonStatusCode = 'NOT_FOUND';
            throw err;
        }

        const profile = await this.profileRepo.findOne({ where: { account_id: accountId } });

        // 2) Check email trùng (nếu có thay đổi)
        if (body.email && body.email !== profile?.email) {
            const existed = await this.profileRepo.findOne({ where: { email: body.email } });
            if (existed && existed.account_id !== accountId) {
                const err: any = new Error('Email đã được sử dụng bởi tài khoản khác');
                err.status = 400;
                err.reasonStatusCode = 'BAD_REQUEST';
                throw err;
            }
        }

        // 3) Partial update — `!== undefined` để phân biệt "không gửi" vs "gửi null/empty"
        if (profile) {
            if (body.address !== undefined) profile.address = body.address;
            if (body.avatar_url !== undefined) profile.avatar_url = body.avatar_url; // null = xóa
            if (body.date_of_birth !== undefined) profile.date_of_birth = body.date_of_birth;
            if (body.email !== undefined) profile.email = body.email;
            if (body.full_name !== undefined) profile.full_name = body.full_name;
            if (body.gender !== undefined) profile.gender = body.gender;
        }

        // 4) Lưu
        await this.accountRepo.save(account);
        if (profile) {
            await this.profileRepo.save(profile);
        }

        // 5) Trả response chuẩn
        return this.buildSuccessResponse(account, profile);
    }

    private buildSuccessResponse(account: Accounts, profile: Profiles | null): UpdateProfileResponse {
        return {
            message: 'Cập nhật hồ sơ thành công',
            status: 200,
            reasonStatusCode: 'OK',
            data: {
                full_name: profile?.full_name ?? '',
                gender: profile?.gender ?? 'other',
                date_of_birth: profile?.date_of_birth ?? '2000-01-01',
                address: profile?.address ?? '',
                email: profile?.email ?? '',
                avatar_url: profile?.avatar_url ?? null,
            },
            is_success: true,
            includeData: true,
        };
    }
}
