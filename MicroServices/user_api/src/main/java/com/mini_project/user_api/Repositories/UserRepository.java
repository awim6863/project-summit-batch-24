package com.mini_project.user_api.Repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mini_project.user_api.Entities.User;


public interface UserRepository extends JpaRepository<User, String>{
    User findByEmail(String email);
}
