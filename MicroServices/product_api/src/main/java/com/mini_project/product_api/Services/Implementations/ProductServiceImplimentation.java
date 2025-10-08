package com.mini_project.product_api.Services.Implementations;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.mini_project.product_api.DTO.ProductApprovalDTO;
import com.mini_project.product_api.DTO.ProductSubmissionDTO;
import com.mini_project.product_api.DTO.ProductUpdateDTO;
import com.mini_project.product_api.Entities.ProductEntity;
import com.mini_project.product_api.Enums.ApprovalStatusEnum;
import com.mini_project.product_api.Repositories.Interfaces.ProductRepository;
import com.mini_project.product_api.Services.Interfaces.ProductService;
import com.mini_project.product_api.Utility.CustomExceptions.InvalidApprovalStatusException;
import com.mini_project.product_api.Utility.CustomExceptions.ResourceNotFoundException;

@Service
public class ProductServiceImplimentation implements ProductService{
    private final ProductRepository productRepository;
    private final ModelMapper modelMapper;
    private final Logger logger = LoggerFactory.getLogger(ProductServiceImplimentation.class);

    public ProductServiceImplimentation(ProductRepository productRepository, ModelMapper modelMapper){
        this.productRepository = productRepository;
        this.modelMapper = modelMapper;
    }

    @Override
    public List<ProductEntity> getAllProducts(ApprovalStatusEnum approvalStatus){
        try{
            if (approvalStatus == null){
                return productRepository.findAll();
            }
            return productRepository.findByApprovalStatus(approvalStatus);
        }catch(Exception e){
            throw new RuntimeException("Product Retrieval issue on product micro service");
        }
        
    }

    @Override
    public Page<ProductEntity> getPaginatedProducts (int page, int size, String sortBy){
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy));
        System.out.println("Pageable: " + pageable);
        Page<ProductEntity> result =  this.productRepository.findAll(pageable);
        System.out.println("Page size: " + result.getSize() + ", total elements: " + result.getTotalElements());
        return result;
    }

    @Override
    public List<ProductEntity> getSupplierProducts(String supplierId){
        try{
            return this.productRepository.findBySupplierId(supplierId);
        }catch(Exception e){
            throw new RuntimeException("Product fetching by supplieId issue on product micro service");
        }
        
    }

    @Override
    public ProductEntity getProductById(Long id){
            return productRepository.findById(id)
                    .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id + " on product micro service "));
    }

    @Override
    @Transactional
    public Long saveProduct(ProductSubmissionDTO productSubmissionDTO){
        try{
            ProductEntity product = modelMapper.map(productSubmissionDTO, ProductEntity.class);
            product.setAvailableQuantity(product.getStockQuantity());
            
            ProductEntity savedProdut = productRepository.save(product);
            logger.info("product added with id: " + savedProdut.getId());

            return savedProdut.getId();
        }catch (Exception e){
            throw new RuntimeException("Product saving issue on product micro service");
        }
    }

    @Override
    @Transactional
    public void updateProduct (Long productId, ProductUpdateDTO productUpdateDTO){
        try{
            ProductEntity product = this.getProductById(productId);

            if(productUpdateDTO.getUnitPrice() != null){
                product.setUnitPrice(productUpdateDTO.getUnitPrice());
            }
            
            if(productUpdateDTO.getStockQuantity() != null){
                product.setStockQuantity(productUpdateDTO.getStockQuantity());
                product.setAvailableQuantity(productUpdateDTO.getStockQuantity());
            }
            
            productRepository.save(product);
        }catch(Exception e){
            throw new RuntimeException("Product update issue on product micro service");
        }
        
    }

    @Override
    @Transactional
    public void deleteProduct (Long productId){
        try{
            ProductEntity product = this.getProductById(productId);

            productRepository.delete(product);
            logger.info("product deleted with id: " + productId);
        }catch(Exception e){
            throw new RuntimeException("Product deletion issue on product micro service");
        }
        
    }

    @Override
    @Transactional
    public void approveProduct (Long productId, ProductApprovalDTO productApprovalDTO){
        try{
            ProductEntity product = this.getProductById(productId);
        
            ApprovalStatusEnum status;
            try {
                status = ApprovalStatusEnum.valueOf(productApprovalDTO.getApprovalStatus().toString()); 
            } catch (Exception e) {
                throw new InvalidApprovalStatusException("Invalid approval status: " + e);
            }

            product.setApprovalStatus(status);
            productRepository.save(product);
        }catch(Exception e){
            throw new RuntimeException("Product approval issue on product micro service");
        }
        
    }
}
