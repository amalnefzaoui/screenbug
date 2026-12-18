package com.screenbug.screenbug.repository;

import com.screenbug.screenbug.entity.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TicketRepository extends JpaRepository<Ticket, Long> {
    List<Ticket> findByAuteurId(Long auteurId);
}