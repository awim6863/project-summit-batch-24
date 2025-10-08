package com.mini_project.product_api.Services.Interfaces;

import java.util.List;

import org.springframework.data.domain.Page;

import com.mini_project.product_api.DTO.ProductApprovalDTO;
import com.mini_project.product_api.DTO.ProductSubmissionDTO;
import com.mini_project.product_api.DTO.ProductUpdateDTO;
import com.mini_project.product_api.Entities.ProductEntity;
import com.mini_project.product_api.Enums.ApprovalStatusEnum;

public interface ProductService {
    List<ProductEntity> getAllProducts(ApprovalStatusEnum approvalStatus);
    Page<ProductEntity> getPaginatedProducts(int page, int size, String sortBy);
    List<ProductEntity> getSupplierProducts(String supplierId);
    ProductEntity getProductById(Long id);
    Long saveProduct(ProductSubmissionDTO productSubmissionDTO);
    void updateProduct(Long productId, ProductUpdateDTO productUpdateDTO);
    void deleteProduct (Long productId);
    void approveProduct (Long productId, ProductApprovalDTO productApprovalDTO);
}
