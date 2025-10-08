package com.mini_project.user_api.Services.Interfaces;

import com.mini_project.user_api.DTO.AuthenticateUser;
import com.mini_project.user_api.Entities.User;

public interface UserService {
    User getUserById(String id);
    void saveUser(User user);
    String authenticateUser(AuthenticateUser user);
}
