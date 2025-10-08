package com.mini_project.cart_api.Controllers;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.mini_project.cart_api.DTO.CartSubmissionDTO;
import com.mini_project.cart_api.DTO.CartUpdateDTO;
import com.mini_project.cart_api.Entities.Cart;
import com.mini_project.cart_api.Services.Interfaces.CartService;

@RestController
@RequestMapping("/carts")
@CrossOrigin(origins = "*")
public class CartController extends AbstractController {

    private final CartService cartService;

    public CartController(CartService cartService){
        this.cartService = cartService;
    }

    @GetMapping("/users/{userId}")
    public ResponseEntity<List<Cart>> getCartItemsByUserId(@PathVariable String userId){
        List<Cart> carts = cartService.getCartItemsByUserId(userId);
        return sendSuccessResponse(carts);
    }

    @PostMapping("/{userId}")
    public ResponseEntity<Void> saveCart(@RequestBody CartSubmissionDTO cartSubmissionDTO, @PathVariable String userId){
        cartService.saveCart(cartSubmissionDTO, userId);
        return sendCreatedResponse();
    }

    @GetMapping("/{cartId}")
    public ResponseEntity<Cart> getCartByCartId(@PathVariable Long cartId){
        Cart cart = cartService.getCartByCartId(cartId);
        return sendSuccessResponse(cart);
    }

    @PatchMapping("/{cartId}")
    public ResponseEntity<Void> updateCart(@PathVariable Long cartId, @RequestBody CartUpdateDTO cartUpdateDTO){
        cartService.updateCart(cartId, cartUpdateDTO);

        return sendNoContentResponse();
    }

    @DeleteMapping("/{cartId}")
    public ResponseEntity<Void> deleteCart(@PathVariable Long cartId){
        cartService.deleteCart(cartId);

        return sendNoContentResponse();
    }
}