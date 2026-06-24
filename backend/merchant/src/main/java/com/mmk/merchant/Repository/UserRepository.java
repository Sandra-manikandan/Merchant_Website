package com.mmk.merchant.repository;

import com.mmk.merchant.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    // Custom database query method to check credentials during login
    Optional<User> findByEmail(String email);
}