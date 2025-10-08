package com.mini_project.product_api.Utility.CustomExceptions;

public class InvalidApprovalStatusException extends RuntimeException{
    public InvalidApprovalStatusException(String message) {
        super(message);
    }
}
