package com.screenbug.screenbug.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Ticket {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titre;

    private String description;

    private String videoPath;

    @Enumerated(EnumType.STRING)
    private Statut statut = Statut.NOUVEAU;

    private String solution;

    private LocalDateTime dateCreation = LocalDateTime.now();

    @ManyToOne
    private Projet projet;

    @ManyToOne
    private User auteur;

    @ManyToOne
    private User developpeur;
}