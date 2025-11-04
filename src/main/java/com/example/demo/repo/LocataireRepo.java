package com.example.demo.repo;

import com.example.demo.model.Locataire;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LocataireRepo extends JpaRepository<Locataire, Long> {}