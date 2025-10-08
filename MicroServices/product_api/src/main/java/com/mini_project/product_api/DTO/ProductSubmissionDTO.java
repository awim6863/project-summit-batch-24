package com.mini_project.product_api.DTO;

import java.math.BigDecimal;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;


@Data
public class ProductSubmissionDTO {
    
    @NotNull(message = "Name can't be null")
    private String name;

    private String description;

    @NotNull(message = "Unit price can't be null")
    @Min(value = 0, message = "Unit Price should be greater than 0")
    private BigDecimal unitPrice;

    @NotNull
    private String supplierId;

    @NotNull
    @Min(value = 1, message = "Stock Quantity should be at least one")
    private Integer stockQuantity;
    
    private String imagePath;
}
