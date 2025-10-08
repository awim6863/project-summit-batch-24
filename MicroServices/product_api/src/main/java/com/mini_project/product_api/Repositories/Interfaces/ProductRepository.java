package com.mini_project.product_api.Repositories.Interfaces;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.mini_project.product_api.Entities.ProductEntity;
import com.mini_project.product_api.Enums.ApprovalStatusEnum;

public interface ProductRepository extends JpaRepository<ProductEntity, Long>{
    List<ProductEntity> findByApprovalStatus(ApprovalStatusEnum status);
    List<ProductEntity> findBySupplierId(String supplierId);
}
