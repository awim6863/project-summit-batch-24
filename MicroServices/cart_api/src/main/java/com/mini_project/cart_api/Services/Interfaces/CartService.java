package com.mini_project.cart_api.Services.Interfaces;

import java.util.List;

import com.mini_project.cart_api.DTO.CartSubmissionDTO;
import com.mini_project.cart_api.DTO.CartUpdateDTO;
import com.mini_project.cart_api.Entities.Cart;

public interface CartService {
    List<Cart> getCartItemsByUserId(String userId);
    void saveCart(CartSubmissionDTO cartSubmissionDTO, String userId);
    Cart getCartByCartId (Long cartId);
    void updateCart(Long cartId, CartUpdateDTO cartUpdateDTO);
    void deleteCart (Long cartId);
}
