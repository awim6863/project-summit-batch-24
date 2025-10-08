package com.mini_project.product_api.Utility;

import java.nio.file.AccessDeniedException;


import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import com.mini_project.product_api.Utility.CustomExceptions.InvalidApprovalStatusException;
import com.mini_project.product_api.Utility.CustomExceptions.ResourceNotFoundException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private final Logger logger = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    // Validation errors (DTO validation)
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<String> handleValidationErrors(MethodArgumentNotValidException ex) {
        String errorMessage = ex.getBindingResult().getAllErrors().get(0).getDefaultMessage();

        logger.warn("Validation failed: " + errorMessage);

        return ResponseEntity.status(400).body("Object Validation Failed");
    }

    // Invalid path/query parameters
    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<String> handleTypeMismatch(MethodArgumentTypeMismatchException ex) {
        String message = "Invalid value for parameter:" + ex.getMessage();

        logger.warn(message);

        return ResponseEntity.status(400).body("Invalid value for parameter");
    }

    // Resource not found (custom exception)
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<String> handleResourceNotFound(ResourceNotFoundException ex) {

        logger.warn("Resource not found: " + ex.getMessage());
        
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Resource not found");
    }

    // Database errors
    @ExceptionHandler(DataAccessException.class)
    public ResponseEntity<String> handleDatabaseException(DataAccessException ex) {

        logger.error("Database error: " + ex.getMessage(), ex);

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Database error");
    }

    // Unauthorized access
    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<String> handleAccessDenied(AccessDeniedException ex) {
        logger.error("Access denied: " + ex.getMessage());
        return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Access Denied");
    }

    // IllegalArgumentException
    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<String> handleIllegalArgument(IllegalArgumentException ex) {
        logger.warn("Invalid argument: " + ex.getMessage());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid Argument");
    }

    // ApprovalStatus JSON request body error
    @ExceptionHandler(InvalidApprovalStatusException.class)
    public ResponseEntity<String> handleInvalidStatus(InvalidApprovalStatusException ex) {
        logger.warn("Invalid approval status : " + ex.getMessage());

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid Approval Status");
    }

    // Generic exception handler (last fallback)
    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleGenericException(Exception ex) {

        logger.error("Unexpected error Occured " + ex.getMessage());

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Unexpected Error Occured");
    }
}

