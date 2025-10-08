package com.mini_project.cart_api.Repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mini_project.cart_api.Entities.Cart;

public interface CartRepository extends JpaRepository<Cart, Long>  {
    List<Cart> findByUserId(String userId);
}
