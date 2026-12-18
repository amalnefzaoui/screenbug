package com.screenbug.screenbug.controller;

import com.screenbug.screenbug.entity.Projet;
import com.screenbug.screenbug.service.ProjetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/projets")
@CrossOrigin("*")
public class ProjetController {

    @Autowired
    private ProjetService projetService;

    @PostMapping
    public Projet ajouter(@RequestBody Projet projet) {
        return projetService.ajouter(projet);
    }

    @GetMapping
    public List<Projet> lister() {
        return projetService.lister();
    }

    @DeleteMapping("/{id}")
    public void supprimer(@PathVariable Long id) {
        projetService.supprimer(id);
    }
}