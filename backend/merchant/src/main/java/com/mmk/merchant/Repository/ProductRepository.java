package com.mmk.merchant.repository;

import com.mmk.merchant.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    // JpaRepository automatically handles basic CRUD operations like save(), findAll(), deleteById()
}