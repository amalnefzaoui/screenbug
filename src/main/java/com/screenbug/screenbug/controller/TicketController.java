package com.screenbug.screenbug.controller;

import com.screenbug.screenbug.entity.Statut;
import com.screenbug.screenbug.entity.Ticket;
import com.screenbug.screenbug.service.TicketService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.http.MediaTypeFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin("*")
public class TicketController {

    @Autowired
    private TicketService ticketService;

    @PostMapping
    public Ticket creer(@RequestParam String titre,
                        @RequestParam String description,
                        @RequestParam Long projetId,
                        @RequestParam Long auteurId,
                        @RequestParam(required = false) MultipartFile video) throws IOException {
        return ticketService.creer(titre, description, projetId, auteurId, video);
    }

    @GetMapping
    public List<Ticket> lister() {
        return ticketService.lister();
    }

    @GetMapping("/{id}")
    public Ticket trouver(@PathVariable Long id) {
        return ticketService.trouver(id);
    }

    @GetMapping("/auteur/{auteurId}")
    public List<Ticket> mesTickets(@PathVariable Long auteurId) {
        return ticketService.mesTickets(auteurId);
    }

    @PutMapping("/{id}/statut")
    public Ticket changerStatut(@PathVariable Long id,
                                @RequestParam Statut statut,
                                @RequestParam(required = false) Long developpeurId,
                                @RequestParam(required = false) String solution) {
        return ticketService.changerStatut(id, statut, developpeurId, solution);
    }

    @GetMapping("/video/{nomFichier}")
    public ResponseEntity<Resource> video(@PathVariable String nomFichier) {
        Resource fichier = new FileSystemResource("uploads/" + nomFichier);
        MediaType type = MediaTypeFactory.getMediaType(nomFichier)
                .orElse(MediaType.APPLICATION_OCTET_STREAM);
        return ResponseEntity.ok().contentType(type).body(fichier);
    }
}