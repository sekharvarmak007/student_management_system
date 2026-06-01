package com.sms.service;

import com.sms.service.dto.auth.*;

public interface AuthService {
    TokenResponse login(LoginRequest request);
    TokenResponse refreshToken(String refreshToken);
    void logout(String username);
    void forgotPassword(String email);
    void resetPassword(ResetPasswordRequest request);
    UserProfileResponse getProfile(String username);
    UserProfileResponse updateProfile(String username, UpdateProfileRequest request);
    void register(StudentRegisterRequest request);
}
