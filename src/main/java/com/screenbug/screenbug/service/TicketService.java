package com.screenbug.screenbug.service;

import com.screenbug.screenbug.entity.*;
import com.screenbug.screenbug.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.*;
import java.util.List;

@Service
public class TicketService {

    @Autowired
    private TicketRepository ticketRepository;

    @Autowired
    private ProjetRepository projetRepository;

    @Autowired
    private UserRepository userRepository;

    private final String dossierVideos = "uploads/";

    public Ticket creer(String titre, String description, Long projetId,
                        Long auteurId, MultipartFile video) throws IOException {
        Ticket ticket = new Ticket();
        ticket.setTitre(titre);
        ticket.setDescription(description);
        ticket.setProjet(projetRepository.findById(projetId).orElse(null));
        ticket.setAuteur(userRepository.findById(auteurId).orElse(null));

        if (video != null && !video.isEmpty()) {
            Files.createDirectories(Paths.get(dossierVideos));
            String nomFichier = System.currentTimeMillis() + "_"
                    + video.getOriginalFilename().replace(" ", "_");
            Files.copy(video.getInputStream(), Paths.get(dossierVideos + nomFichier));
            ticket.setVideoPath(nomFichier);
        }
        return ticketRepository.save(ticket);
    }

    public List<Ticket> lister() {
        return ticketRepository.findAll();
    }

    public Ticket trouver(Long id) {
        return ticketRepository.findById(id).orElse(null);
    }

    public List<Ticket> mesTickets(Long auteurId) {
        return ticketRepository.findByAuteurId(auteurId);
    }

    public Ticket changerStatut(Long id, Statut statut, Long developpeurId, String solution) {
        Ticket ticket = trouver(id);
        ticket.setStatut(statut);
        if (developpeurId != null) {
            ticket.setDeveloppeur(userRepository.findById(developpeurId).orElse(null));
        }
        if (solution != null) {
            ticket.setSolution(solution);
        }
        return ticketRepository.save(ticket);
    }
}