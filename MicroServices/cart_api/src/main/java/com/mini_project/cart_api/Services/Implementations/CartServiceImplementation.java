package com.mini_project.cart_api.Services.Implementations;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mini_project.cart_api.DTO.CartSubmissionDTO;
import com.mini_project.cart_api.DTO.CartUpdateDTO;
import com.mini_project.cart_api.Entities.Cart;
import com.mini_project.cart_api.Repositories.CartRepository;
import com.mini_project.cart_api.Services.Interfaces.CartService;
import com.mini_project.cart_api.Utility.CustomExceptions.ResourceNotFoundException;

@Service
public class CartServiceImplementation implements CartService {

    private final CartRepository cartRepository;
    private final ModelMapper modelMapper;

    public CartServiceImplementation(CartRepository cartRepository, ModelMapper modelMapper){
        this.cartRepository = cartRepository;
        this.modelMapper = modelMapper;
    }

    @Override
    public List<Cart> getCartItemsByUserId(String userId) {
        try{
            return cartRepository.findByUserId(userId);
        }catch(Exception e){
            throw new RuntimeException("Cart Item retrieving issue for user id :" + userId + " on Cart micro service");
        }
        
    }

    @Override
    @Transactional
    public void saveCart(CartSubmissionDTO cartSubmissionDTO, String userId){
        try{
            Cart cart = this.modelMapper.map(cartSubmissionDTO, Cart.class);
            cart.setUserId(userId);

            cartRepository.save(cart);
        }catch(Exception e){
            throw new RuntimeException("Cart saving issue on cart micro service");
        }
        
    }
    
    @Override
    public Cart getCartByCartId (Long cartId){
        return cartRepository.findById(cartId)
            .orElseThrow(() -> new ResourceNotFoundException("Cart not found with id :"+ cartId + " on cart micro service"));
    }

    @Override
    @Transactional
    public void updateCart(Long cartId, CartUpdateDTO cartUpdateDTO){
        try{
            Cart cart = this.getCartByCartId(cartId);
            if (cartUpdateDTO.getQuantity() != null){
                cart.setQuantity(cartUpdateDTO.getQuantity());
            }
            if (cartUpdateDTO.getIsDeleted() != null){
                cart.setIsDeleted(cartUpdateDTO.getIsDeleted());
            }
            cartRepository.save(cart);
        }catch(Exception e){
            throw new RuntimeException("Cart update issue on cart id :" + cartId + " on cart micro service");
        }
        
    }

    @Override
    public void deleteCart(Long cartId){
        try{
            Cart cart = this.getCartByCartId(cartId);
            cartRepository.delete(cart);
        }catch(Exception e){
            throw new RuntimeException("Cart item deletion issue on cart id :" + cartId + " on cart micro service");
        }
        
    }
}
