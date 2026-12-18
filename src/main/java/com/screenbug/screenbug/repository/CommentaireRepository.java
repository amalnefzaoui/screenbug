package com.screenbug.screenbug.repository;

import com.screenbug.screenbug.entity.Commentaire;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CommentaireRepository extends JpaRepository<Commentaire, Long> {
    List<Commentaire> findByTicketId(Long ticketId);
}