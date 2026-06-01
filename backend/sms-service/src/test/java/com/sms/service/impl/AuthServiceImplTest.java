package com.sms.service.impl;

import com.sms.service.exception.BadRequestException;
import com.sms.repository.entity.User;
import com.sms.repository.repository.UserRepository;
import com.sms.security.jwt.JwtUtil;
import com.sms.service.dto.auth.LoginRequest;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceImplTest {

    @Mock private AuthenticationManager authenticationManager;
    @Mock private UserDetailsService userDetailsService;
    @Mock private UserRepository userRepository;
    @Mock private JwtUtil jwtUtil;
    @Mock private PasswordEncoder passwordEncoder;

    @InjectMocks
    private AuthServiceImpl authService;

    @Test
    void refreshToken_shouldThrow_whenTokenIsInvalid() {
        when(userRepository.findByRefreshToken("bad-token")).thenReturn(Optional.empty());

        assertThatThrownBy(() -> authService.refreshToken("bad-token"))
            .isInstanceOf(BadRequestException.class)
            .hasMessageContaining("Invalid refresh token");
    }

    @Test
    void resetPassword_shouldThrow_whenTokenExpired() {
        User user = User.builder()
            .username("admin")
            .email("admin@sms.edu")
            .password("hashed")
            .firstName("Admin")
            .lastName("User")
            .passwordResetToken("expired-token")
            .passwordResetExpires(LocalDateTime.now().minusHours(2))
            .build();

        when(userRepository.findByPasswordResetToken("expired-token")).thenReturn(Optional.of(user));

        com.sms.service.dto.auth.ResetPasswordRequest req = new com.sms.service.dto.auth.ResetPasswordRequest();
        req.setToken("expired-token");
        req.setNewPassword("NewPass@123");

        assertThatThrownBy(() -> authService.resetPassword(req))
            .isInstanceOf(BadRequestException.class)
            .hasMessageContaining("expired");
    }
}
