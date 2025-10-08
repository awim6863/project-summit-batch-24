package com.mini_project.product_api.Controllers;

import java.util.List;

// import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.mini_project.product_api.DTO.ProductApprovalDTO;
import com.mini_project.product_api.DTO.ProductSubmissionDTO;
import com.mini_project.product_api.DTO.ProductUpdateDTO;
import com.mini_project.product_api.Entities.ProductEntity;
import com.mini_project.product_api.Enums.ApprovalStatusEnum;
import com.mini_project.product_api.Services.Interfaces.ProductService;

@RestController
@RequestMapping("/products")
@CrossOrigin(origins = "*")  // allow all origins

public class ProductController extends AbstractController{
    private final ProductService productService;

    public ProductController(ProductService productService){
        this.productService = productService;
    }

    @GetMapping("")
    public ResponseEntity<List<ProductEntity>> getAllProducts(
        @RequestParam(name = "status", required = false) ApprovalStatusEnum status
    ){
        List<ProductEntity> products = productService.getAllProducts(status);
        return sendSuccessResponse(products);
    }

    // @GetMapping("/pagination")
    // public Page<ProductEntity> getPaginatedProducts(
    //     @RequestParam(defaultValue = "0") int page,
    //     @RequestParam(defaultValue = "5") int size,
    //     @RequestParam(defaultValue = "name") String sortBy
    // ){
    //     return this.productService.getPaginatedProducts(page, size, sortBy);
    // }


    @GetMapping("/suppliers/{supplierId}")
    public ResponseEntity<List<ProductEntity>> getSupplierProducts(@PathVariable String supplierId){
        List<ProductEntity> products = this.productService.getSupplierProducts(supplierId);
        return sendSuccessResponse(products);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductEntity> getProductById(@PathVariable Long id) {
        ProductEntity product = productService.getProductById(id);
        return sendSuccessResponse(product);
    }

    @PostMapping("")
    public ResponseEntity<Long> saveProduct(@RequestBody ProductSubmissionDTO productSubmissionDTO){
        Long savedProductId = productService.saveProduct(productSubmissionDTO);
        return sendCreatedResponse(savedProductId);
    }

    @PatchMapping("/{productId}")
    public ResponseEntity<Void> updateProduct(@PathVariable Long productId, @RequestBody ProductUpdateDTO productUpdateDTO){
        productService.updateProduct(productId, productUpdateDTO);

        return sendNoContentResponse();
    }
    
    @DeleteMapping("/{productId}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long productId){
        productService.deleteProduct(productId);

        return sendNoContentResponse();
    }

    @PatchMapping("/{productId}/approval")
    public ResponseEntity<Void> approveProduct(@PathVariable Long productId, @RequestBody ProductApprovalDTO productApprovalDTO){
        productService.approveProduct(productId, productApprovalDTO);

        return sendNoContentResponse();
    }

}
