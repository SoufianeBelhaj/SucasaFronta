package com.example.demo.repo;

import com.example.demo.model.Logement;
import com.example.demo.model.Reservation;
import com.example.demo.model.Utilisateur;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ReservationRepo extends JpaRepository<Reservation, Long> {
    List<Reservation> findByUtilisateur(Utilisateur utilisateur);
    List<Reservation> findByLogement(Logement logement);

    @Query("SELECT r FROM Reservation r WHERE r.logement.idLogement = :logementId " +
            "AND ((r.dateDebResv <= :dateFin AND r.dateFinResv >= :dateDeb))")
    List<Reservation> findConflictingReservations(
            @Param("logementId") Long logementId,
            @Param("dateDeb") LocalDate dateDeb,
            @Param("dateFin") LocalDate dateFin
    );

    List<Reservation> findByUtilisateurAndDateDebResvAfter(Utilisateur utilisateur, LocalDate date);
    List<Reservation> findByLogementAndDateFinResvBefore(Logement logement, LocalDate date);
}