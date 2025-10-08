package com.mini_project.user_api.Services.Implementations;


import org.springframework.stereotype.Service;

import com.mini_project.user_api.DTO.AuthenticateUser;
import com.mini_project.user_api.Entities.User;
import com.mini_project.user_api.Repositories.UserRepository;
import com.mini_project.user_api.Services.Interfaces.UserService;
import com.mini_project.user_api.Utility.JWTUtil;
import com.mini_project.user_api.Utility.CustomExceptions.ResourceNotFoundException;
import com.mini_project.user_api.Utility.CustomExceptions.UserNotFoundException;

@Service
public class UserServiceImplementation implements UserService{
    private final UserRepository userRepository;

    public UserServiceImplementation(UserRepository userRepository){
        this.userRepository = userRepository;
    }

    public User getUserById(String id){
        return userRepository.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id + " on User micro service"));
    }

    public void saveUser(User user){
        try{
            userRepository.save(user);
        }catch(Exception e){
            throw new RuntimeException("User saving issue on user micro service");
        }
        
    }

    public String authenticateUser(AuthenticateUser user) {
        try{
            User u = this.userRepository.findByEmail(user.getEmail());
            if (u == null){
                throw new UserNotFoundException("User with email " + user.getEmail() + " not found on user micro service");
            }
            else{
                // since this is tempory implementation no password check
                return JWTUtil.generateToken(u);
            }
        }catch(Exception e){
            throw new RuntimeException("User authentication system issue on user micro service");
        }
        
    }
}
