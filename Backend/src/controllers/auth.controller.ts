import { Request, Response } from 'express';
import { User, ProfileType } from '../models/User.model';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { asyncHandler } from '../utils/asyncHandler';
import { JWTService } from '../utils/jwt';
import { Validators } from '../utils/validators';

export class AuthController {
  static register = asyncHandler(async (req: Request, res: Response) => {
    const { name, email, password, phone, esewa_id, profile_type } = req.body;

    Validators.validateRequired(req.body, [
      'name',
      'email',
      'password',
      'phone',
      'profile_type',
    ]);

    if (!Validators.validateEmail(email)) {
      throw ApiError.badRequest('Invalid email format');
    }

    if (!Validators.validatePhone(phone)) {
      throw ApiError.badRequest('Invalid phone number format');
    }

    Validators.validatePassword(password);

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw ApiError.conflict('Email already registered');
    }

    const user = await User.create({
      name,
      email,
      password,
      phone,
      esewa_id,
      profile_type,
    });

    const tokenPayload = {
      userId: user._id.toString(),
      email: user.email,
      profile_type: user.profile_type,
    };

    const tokens = JWTService.generateTokens(tokenPayload);

    res
      .status(201)
      .cookie('accessToken', tokens.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .cookie('refreshToken', tokens.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60 * 1000,
      })
      .json(
        ApiResponse.created(
          {
            user: {
              id: user._id,
              name: user.name,
              email: user.email,
              phone: user.phone,
              profile_type: user.profile_type,
            },
            tokens,
          },
          'User registered successfully'
        )
      );
  });

  static login = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;

    Validators.validateRequired(req.body, ['email', 'password']);

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw ApiError.unauthorized('Invalid email or password');
    }

    const tokenPayload = {
      userId: user._id.toString(),
      email: user.email,
      profile_type: user.profile_type,
    };

    const tokens = JWTService.generateTokens(tokenPayload);

    res
      .cookie('accessToken', tokens.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .cookie('refreshToken', tokens.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60 * 1000,
      })
      .json(
        ApiResponse.success(
          {
            user: {
              id: user._id,
              name: user.name,
              email: user.email,
              phone: user.phone,
              profile_type: user.profile_type,
            },
            tokens,
          },
          'Login successful'
        )
      );
  });

  static logout = asyncHandler(async (req: Request, res: Response) => {
    res
      .clearCookie('accessToken')
      .clearCookie('refreshToken')
      .json(ApiResponse.success(null, 'Logout successful'));
  });

  static refreshToken = asyncHandler(async (req: Request, res: Response) => {
    const refreshToken =
      req.body.refreshToken || req.cookies?.refreshToken;

    if (!refreshToken) {
      throw ApiError.unauthorized('Refresh token is required');
    }

    const decoded = JWTService.verifyToken(refreshToken);

    const user = await User.findById(decoded.userId);
    if (!user) {
      throw ApiError.unauthorized('User not found');
    }

    const tokenPayload = {
      userId: user._id.toString(),
      email: user.email,
      profile_type: user.profile_type,
    };

    const tokens = JWTService.generateTokens(tokenPayload);

    res
      .cookie('accessToken', tokens.accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .json(ApiResponse.success(tokens, 'Token refreshed successfully'));
  });

  static getProfile = asyncHandler(async (req: Request, res: Response) => {
    const user = await User.findById(req.user?._id);

    if (!user) {
      throw ApiError.notFound('User not found');
    }

    res.json(ApiResponse.success(user, 'Profile retrieved successfully'));
  });
}
