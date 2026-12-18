package com.screenbug.screenbug.controller;

import com.screenbug.screenbug.entity.User;
import com.screenbug.screenbug.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin("*")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/inscription")
    public User inscrire(@RequestBody User user) {
        return userService.inscrire(user);
    }

    @PostMapping("/connexion")
    public ResponseEntity<?> connecter(@RequestBody User user) {
        User u = userService.connecter(user.getEmail(), user.getMotDePasse());
        if (u == null) {
            return ResponseEntity.status(401).body("Email ou mot de passe incorrect");
        }
        return ResponseEntity.ok(u);
    }

    @GetMapping
    public List<User> lister() {
        return userService.lister();
    }
}