package com.screenbug.screenbug.repository;

import com.screenbug.screenbug.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
}