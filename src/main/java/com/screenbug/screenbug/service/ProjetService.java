package com.screenbug.screenbug.service;

import com.screenbug.screenbug.entity.Projet;
import com.screenbug.screenbug.repository.ProjetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProjetService {

    @Autowired
    private ProjetRepository projetRepository;

    public Projet ajouter(Projet projet) {
        return projetRepository.save(projet);
    }

    public List<Projet> lister() {
        return projetRepository.findAll();
    }

    public void supprimer(Long id) {
        projetRepository.deleteById(id);
    }
}