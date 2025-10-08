package com.mini_project.user_api.Controllers;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mini_project.user_api.DTO.AuthenticateUser;
import com.mini_project.user_api.Entities.User;
import com.mini_project.user_api.Services.Interfaces.UserService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;



@RestController
@RequestMapping("/users")
@CrossOrigin("*")
public class UserContoller extends AbstractController{

    private final UserService userService;
    public UserContoller(UserService userService){
        this.userService = userService;
    }

    @GetMapping("/{userId}")
    public ResponseEntity<User> getUserById(@PathVariable String userId) {
        User user = userService.getUserById(userId);

        return sendSuccessResponse(user);
    }

    @PostMapping("")
    public ResponseEntity<Void> saveUser(@RequestBody User user) {
        userService.saveUser(user);
        
        return sendCreatedResponse();
    }
    
    @PostMapping("/authentication")
    public ResponseEntity<String> authenticateUser(@RequestBody AuthenticateUser user){
        String token = userService.authenticateUser(user);

        return sendSuccessResponse(token);
    }
    
}
