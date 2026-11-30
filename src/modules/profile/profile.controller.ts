// src/modules/profile/profile.controller.ts
import { Post, Route, Body, Tags, Response, Controller, SuccessResponse, Path, Example, Put } from 'tsoa';
import { Created, OK } from '../../helpers/errors/success.handle';
import { ProfileService } from './profile.service';
import { CompleteProfileDto, UpdateProfileRequest } from './profile.dto';
import { UpdateProfileResponse } from './profile.types';

@Tags('Profile')
@Route('v1/profile')
export class ProfileController extends Controller {
    private profileService = new ProfileService();

    // Thêm :accountId vào Route
    @Post('/:accountId')
    @SuccessResponse(201, 'Cập nhật hồ sơ thành công')
    @Response(400, 'Dữ liệu không hợp lệ')
    @Response(404, 'Không tìm thấy tài khoản')
    @Example<{
        message: string;
        status: number;
        reasonStatusCode: string;
        data: { message: string };
        is_success: boolean;
        includeData: boolean;
    }>({
        message: 'Cập nhật hồ sơ thành công',
        status: 201,
        reasonStatusCode: 'Created',
        data: {
            message: 'Gửi hồ sơ thành công, vui lòng chờ Admin duyệt',
        },
        is_success: true,
        includeData: true,
    })
    public async completeProfile(
        @Path() accountId: string, // Lấy ID từ URL
        @Body() body: CompleteProfileDto,
    ): Promise<{ message: string; data: any }> {
        // Gọi service với accountId
        const account = await this.profileService.completeProfile(accountId, body);

        return new Created({
            message: 'Cập nhật hồ sơ thành công',
            data: account,
        });
    }

    @Put('/update/{accountId}')
    @SuccessResponse(200, 'Cập nhật hồ sơ thành công')
    @Response(400, 'Dữ liệu không hợp lệ')
    @Response(404, 'Không tìm thấy tài khoản')
    @Example<UpdateProfileResponse>({
        message: 'Cập nhật hồ sơ thành công',
        status: 200,
        reasonStatusCode: 'OK',
        data: {
            full_name: 'Nguyen Van A',
            gender: 'man',
            date_of_birth: '1990-01-01',
            address: '123 Đường ABC, Quận 1, TP.HCM',
            email: 'nguyenvana@example.com',
            avatar_url: null,
        },
        is_success: true,
        includeData: true,
    })
    public async updateProfile(
        @Path() accountId: string,
        @Body() body: UpdateProfileRequest,
    ): Promise<UpdateProfileResponse> {
        const result = await this.profileService.updateProfile(accountId, body);
        return new OK({
            message: 'Cập nhật hồ sơ thành công',
            data: result,
        });
    }
}
