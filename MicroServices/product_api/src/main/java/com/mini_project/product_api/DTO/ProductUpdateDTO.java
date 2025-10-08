package com.mini_project.product_api.DTO;

import java.math.BigDecimal;

import jakarta.validation.constraints.Min;
import lombok.Data;

@Data
public class ProductUpdateDTO {
    @Min(value = 0, message = "Unit price should be greater than 0")
    private BigDecimal unitPrice;

    @Min(value = 1, message = "Stock quantity should be at least one")
    private Integer stockQuantity;
}
