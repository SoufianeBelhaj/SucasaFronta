package com.example.demo.repo;

import com.example.demo.model.TypeLogement;
import com.example.demo.model.TypeLogementEnum;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TypeLogementRepo extends JpaRepository<TypeLogement, Long> {
    Optional<TypeLogement> findByTypeLog(TypeLogementEnum typeLog);
}