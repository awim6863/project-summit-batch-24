package com.mini_project.user_api.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthenticateUser {
    private String email;
    private String password;
}
