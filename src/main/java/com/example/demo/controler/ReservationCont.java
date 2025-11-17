package com.example.demo.controler;




import com.example.demo.model.Reservation;
import com.example.demo.repo.ReservationRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins = "*") // Autoriser React
public class ReservationCont {

    @Autowired
    private ReservationRepo reservationRepository;

    // -----------------------------
    // Récupérer toutes les réservations
    // -----------------------------
    @GetMapping
    public List<Reservation> getAllReservations() {
        return reservationRepository.findAll(); // renvoie un tableau JSON
    }

    // -----------------------------
    // Récupérer une réservation par ID
    // -----------------------------
    @GetMapping("/{id}")
    public Reservation getReservationById(@PathVariable Long id) {
        return reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Réservation non trouvée avec l'id " + id));
    }

    // -----------------------------
    // Ajouter une réservation
    // -----------------------------
    @PostMapping
    public Reservation createReservation(@RequestBody Reservation reservation) {
        return reservationRepository.save(reservation);
    }

    // -----------------------------
    // Mettre à jour une réservation
    // -----------------------------
    @PutMapping("/{id}")
    public Reservation updateReservation(@PathVariable Long id, @RequestBody Reservation resvDetails) {
        Reservation reservation = reservationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Réservation non trouvée avec l'id " + id));

        reservation.setDateDebResv(resvDetails.getDateDebResv());
        reservation.setDateFinResv(resvDetails.getDateFinResv());
        reservation.setUtilisateur(resvDetails.getUtilisateur());
        reservation.setLogement(resvDetails.getLogement());

        return reservationRepository.save(reservation);
    }

    // -----------------------------
    // Supprimer une réservation
    // -----------------------------
    @DeleteMapping("/{id}")
    public String deleteReservation(@PathVariable Long id) {
        reservationRepository.deleteById(id);
        return "Réservation supprimée avec succès !";
    }
}
