package com.screenbug.screenbug.service;

import com.screenbug.screenbug.entity.User;
import com.screenbug.screenbug.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User inscrire(User user) {
        return userRepository.save(user);
    }

    public User connecter(String email, String motDePasse) {
        User user = userRepository.findByEmail(email);
        if (user != null && user.getMotDePasse().equals(motDePasse)) {
            return user;
        }
        return null;
    }

    public List<User> lister() {
        return userRepository.findAll();
    }
}