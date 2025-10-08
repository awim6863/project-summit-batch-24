package com.mini_project.product_api.Entities;

import java.math.BigDecimal;

import com.mini_project.product_api.Enums.ApprovalStatusEnum;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ProductEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // SERIAL in Postgres
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String description;

    @Column(name = "unit_price", precision = 10, scale = 2, nullable = false)
    private BigDecimal unitPrice;

    @Column(name = "supplier_id", nullable = false)
    private String supplierId;

    @Column(name = "stock_quantity", nullable = false)
    private Integer stockQuantity;

    @Column(name = "available_quantity")
    private Integer availableQuantity;

    @Enumerated(EnumType.STRING) // Maps ENUM as string
    @Column(name = "approval_status")
    private ApprovalStatusEnum approvalStatus = ApprovalStatusEnum.PENDING;

    @Column(name = "approval_officer_id")
    private String approvalOfficerId;

    @Column(name = "image_path", columnDefinition = "TEXT")
    private String imagePath;
}
