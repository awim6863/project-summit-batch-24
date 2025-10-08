package com.mini_project.cart_api.DTO;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CartUpdateDTO {
    @NotNull(message = "Product Quantitiy can't be null")
    @Min(value = 1, message = "Minimum product quantity is 1")
    private Integer quantity;
    
    private Boolean isDeleted; 
}
