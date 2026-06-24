package com.mmk.merchant.service;

import com.mmk.merchant.model.User;
import com.mmk.merchant.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Logic for creating new users
    public User registerUser(User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists!");
        }
        return userRepository.save(user);
    }

    // Logic for verifying users on login
    public User loginUser(String email, String password) {
        Optional<User> existingUser = userRepository.findByEmail(email);

        if (existingUser.isPresent() && existingUser.get().getPassword().equals(password)) {
            return existingUser.get(); // Credentials match
        }

        throw new RuntimeException("Invalid Email or Password");
    }
}