package com.example.demo.repo;

import com.example.demo.model.TypeUtilisateur;
import com.example.demo.model.TypeUtilisateurEnum;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TypeUtilisateurRepo extends JpaRepository<TypeUtilisateur, Long> {
    Optional<TypeUtilisateur> findByTypeUtilisateur(TypeUtilisateurEnum typeUtilisateur);
}