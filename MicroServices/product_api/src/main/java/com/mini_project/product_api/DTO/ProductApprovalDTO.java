package com.mini_project.product_api.DTO;

import com.mini_project.product_api.Enums.ApprovalStatusEnum;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ProductApprovalDTO {
    
    @NotNull(message = "Approval Status should not be null")
    private ApprovalStatusEnum approvalStatus;

    @NotNull (message = "Approval Officer Id should not null")
    private String approvalOfficerId;
}
