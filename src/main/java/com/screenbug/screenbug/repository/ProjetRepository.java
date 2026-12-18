package com.screenbug.screenbug.repository;

import com.screenbug.screenbug.entity.Projet;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProjetRepository extends JpaRepository<Projet, Long> {
}