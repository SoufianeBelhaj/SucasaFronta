package com.example.demo.repo;

import com.example.demo.model.Logement;
import com.example.demo.model.TypeLogement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LogementRepo extends JpaRepository<Logement, Long> {
    List<Logement> findByTypeLogement(TypeLogement typeLogement);
    List<Logement> findByPrixResvLogementLessThanEqual(Double prix);
    List<Logement> findBySurfaceLogementGreaterThanEqual(Double surface);
}