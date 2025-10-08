package com.mini_project.product_api.Controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;


public abstract class AbstractController {
    
    protected <T> ResponseEntity<T> sendSuccessResponse(T data){
        return ResponseEntity.status(HttpStatus.OK).body(data);
    }

    protected <T> ResponseEntity<T> sendCreatedResponse(T data){
        if (data == null){
            return ResponseEntity.status(HttpStatus.CREATED).body(null);
        }
        else{
            return ResponseEntity.status(HttpStatus.CREATED).body(data);
        }
    }

    protected <T> ResponseEntity<Void> sendNoContentResponse(){
        return ResponseEntity.status(HttpStatus.NO_CONTENT).body(null);
    }
}
