package com.mini_project.cart_api.Controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;


public abstract class AbstractController {
    
    protected <T> ResponseEntity<T> sendSuccessResponse(T data){
        return ResponseEntity.status(HttpStatus.OK).body(data);
    }

    protected <T> ResponseEntity<Void> sendCreatedResponse(){
        return ResponseEntity.status(HttpStatus.CREATED).body(null);
    }

    protected <T> ResponseEntity<Void> sendNoContentResponse(){
        return ResponseEntity.status(HttpStatus.NO_CONTENT).body(null);
    }
}
