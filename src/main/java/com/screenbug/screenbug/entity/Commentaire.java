package com.screenbug.screenbug.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Commentaire {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String texte;

    private Integer secondeVideo;

    private LocalDateTime dateCreation = LocalDateTime.now();

    @ManyToOne
    private Ticket ticket;

    @ManyToOne
    private User auteur;
}