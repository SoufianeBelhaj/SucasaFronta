package com.example.demo.repo;


import com.example.demo.model.Utilisateur;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UtilisateurRepo extends JpaRepository<Utilisateur, Long> {

    // Find by email and fetch the typeUtilisateur eagerly
    @EntityGraph(attributePaths = "typeUtilisateur")
    Optional<Utilisateur> findByEmail(String email);
}
