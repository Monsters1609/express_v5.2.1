// src/modules/auth/auth.controller.ts
import { Post, Route, Body, Tags, Response, Controller, SuccessResponse, Example } from 'tsoa';
import { Created } from '../../helpers/errors/success.handle';
import { SignUpDto } from './dto';
import { AuthService } from './auth.service';

@Route('v1/auth')
@Tags('Auth')
export class AuthController extends Controller {
    private authService = new AuthService();

    @Post('sign-up')
    @SuccessResponse(201, 'Tạo tài khoản thành công')
    @Response(400, 'Dữ liệu không hợp lệ')
    @Response(409, 'Số điện thoại đã tồn tại')
    @Example<{
        message: string;
        status: number;
        reasonStatusCode: string;
        data: { accountId: string; message: string };
        is_success: boolean;
        includeData: boolean;
    }>({
        message: 'Tạo tài khoản thành công',
        status: 201,
        reasonStatusCode: 'Created',
        data: {
            accountId: '123e4567-e89b-12d3-a456-426614174000',
            message: 'Tạo tài khoản thành công. Vui lòng điền thông tin cá nhân.',
        },
        is_success: true,
        includeData: true,
    })
    public async signUp(@Body() body: SignUpDto): Promise<any> {
        // Gọi service xử lý
        const result = await this.authService.signUp(body);

        // Trả về accountId cho Frontend
        return new Created({
            message: 'Tạo tài khoản thành công',
            data: { accountId: result.accountId, message: result.message },
        });
    }
}
