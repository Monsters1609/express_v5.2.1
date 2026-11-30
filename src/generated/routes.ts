/* tslint:disable */
/* eslint-disable */
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import type { TsoaRoute } from '@tsoa/runtime';
import { fetchMiddlewares } from '@tsoa/runtime';
import { ExpressTemplateService } from '@tsoa/runtime/express';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { ProfileController } from './../modules/profile/profile.controller';
// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
import { AuthController } from './../modules/auth/auth.controller';
import type { Request as ExRequest, Response as ExResponse, RequestHandler, Router } from 'express';

// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

const models: TsoaRoute.Models = {
    Gender: {
        dataType: 'refEnum',
        enums: ['man', 'woman', 'other'],
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    CompleteProfileDto: {
        dataType: 'refObject',
        properties: {
            full_name: { dataType: 'string', required: true },
            gender: { ref: 'Gender', required: true },
            date_of_birth: { dataType: 'string', required: true },
            address: { dataType: 'string', required: true },
            email: { dataType: 'union', subSchemas: [{ dataType: 'string' }, { dataType: 'enum', enums: [null] }] },
            avatar_url: {
                dataType: 'union',
                subSchemas: [{ dataType: 'string' }, { dataType: 'enum', enums: [null] }],
            },
        },
        additionalProperties: false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    ProfileData: {
        dataType: 'refObject',
        properties: {
            full_name: { dataType: 'string', required: true },
            gender: { dataType: 'string', required: true },
            date_of_birth: { dataType: 'string', required: true },
            address: { dataType: 'string', required: true },
            email: { dataType: 'string', required: true },
            avatar_url: {
                dataType: 'union',
                subSchemas: [{ dataType: 'string' }, { dataType: 'enum', enums: [null] }],
                required: true,
            },
        },
        additionalProperties: false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    UpdateProfileResponse: {
        dataType: 'refObject',
        properties: {
            message: { dataType: 'string', required: true },
            status: { dataType: 'double', required: true },
            reasonStatusCode: { dataType: 'string', required: true },
            data: { ref: 'ProfileData', required: true },
            is_success: { dataType: 'boolean', required: true },
            includeData: { dataType: 'boolean', required: true },
        },
        additionalProperties: false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    UpdateProfileRequest: {
        dataType: 'refObject',
        properties: {
            full_name: { dataType: 'string' },
            gender: { ref: 'Gender' },
            date_of_birth: { dataType: 'string' },
            address: { dataType: 'string' },
            email: { dataType: 'string' },
            avatar_url: {
                dataType: 'union',
                subSchemas: [{ dataType: 'string' }, { dataType: 'enum', enums: [null] }],
            },
        },
        additionalProperties: false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    SignUpDto: {
        dataType: 'refObject',
        properties: {
            phone_number: { dataType: 'string', required: true },
            password: { dataType: 'string', required: true },
        },
        additionalProperties: false,
    },
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
};
const templateService = new ExpressTemplateService(models, {
    noImplicitAdditionalProperties: 'throw-on-extras',
    bodyCoercion: true,
});

// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

export function RegisterRoutes(app: Router) {
    // ###########################################################################################################
    //  NOTE: If you do not see routes for all of your controllers in this file, then you might not have informed tsoa of where to look
    //      Please look into the "controllerPathGlobs" config option described in the readme: https://github.com/lukeautry/tsoa
    // ###########################################################################################################

    const argsProfileController_completeProfile: Record<string, TsoaRoute.ParameterSchema> = {
        accountId: { in: 'path', name: 'accountId', required: true, dataType: 'string' },
        body: { in: 'body', name: 'body', required: true, ref: 'CompleteProfileDto' },
    };
    app.post(
        '/v1/profile/:accountId',
        ...fetchMiddlewares<RequestHandler>(ProfileController),
        ...fetchMiddlewares<RequestHandler>(ProfileController.prototype.completeProfile),

        async function ProfileController_completeProfile(request: ExRequest, response: ExResponse, next: any) {
            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({
                    args: argsProfileController_completeProfile,
                    request,
                    response,
                    next,
                });

                const controller = new ProfileController();

                await templateService.apiHandler({
                    methodName: 'completeProfile',
                    controller,
                    response,
                    next,
                    validatedArgs,
                    successStatus: 201,
                });
            } catch (err) {
                return next(err);
            }
        },
    );
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    const argsProfileController_updateProfile: Record<string, TsoaRoute.ParameterSchema> = {
        accountId: { in: 'path', name: 'accountId', required: true, dataType: 'string' },
        body: { in: 'body', name: 'body', required: true, ref: 'UpdateProfileRequest' },
    };
    app.put(
        '/v1/profile/update/:accountId',
        ...fetchMiddlewares<RequestHandler>(ProfileController),
        ...fetchMiddlewares<RequestHandler>(ProfileController.prototype.updateProfile),

        async function ProfileController_updateProfile(request: ExRequest, response: ExResponse, next: any) {
            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({
                    args: argsProfileController_updateProfile,
                    request,
                    response,
                    next,
                });

                const controller = new ProfileController();

                await templateService.apiHandler({
                    methodName: 'updateProfile',
                    controller,
                    response,
                    next,
                    validatedArgs,
                    successStatus: 200,
                });
            } catch (err) {
                return next(err);
            }
        },
    );
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
    const argsAuthController_signUp: Record<string, TsoaRoute.ParameterSchema> = {
        body: { in: 'body', name: 'body', required: true, ref: 'SignUpDto' },
    };
    app.post(
        '/v1/auth/sign-up',
        ...fetchMiddlewares<RequestHandler>(AuthController),
        ...fetchMiddlewares<RequestHandler>(AuthController.prototype.signUp),

        async function AuthController_signUp(request: ExRequest, response: ExResponse, next: any) {
            // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

            let validatedArgs: any[] = [];
            try {
                validatedArgs = templateService.getValidatedArgs({
                    args: argsAuthController_signUp,
                    request,
                    response,
                    next,
                });

                const controller = new AuthController();

                await templateService.apiHandler({
                    methodName: 'signUp',
                    controller,
                    response,
                    next,
                    validatedArgs,
                    successStatus: 201,
                });
            } catch (err) {
                return next(err);
            }
        },
    );
    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa

    // WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
}

// WARNING: This file was auto-generated with tsoa. Please do not modify it. Re-run tsoa to re-generate this file: https://github.com/lukeautry/tsoa
