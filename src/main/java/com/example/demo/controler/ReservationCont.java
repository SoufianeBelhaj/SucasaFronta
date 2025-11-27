package com.example.demo.controler;

import com.example.demo.model.Reservation;
import com.example.demo.repo.ReservationRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin(origins = "http://localhost:3000")
public class ReservationCont {

    @Autowired
    private ReservationRepo reservationRepository;

    @GetMapping
    public ResponseEntity<List<Reservation>> getAllReservations() {
        List<Reservation> reservations = reservationRepository.findAll();
        return new ResponseEntity<>(reservations, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Reservation> getReservationById(@PathVariable Long id) {
        Optional<Reservation> reservation = reservationRepository.findById(id);
        return reservation.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @GetMapping("/utilisateur/{utilisateurId}")
    public ResponseEntity<List<Reservation>> getReservationsByUtilisateur(@PathVariable Long utilisateurId) {
        // Note: You'll need to fetch the Utilisateur first or modify this method
        return new ResponseEntity<>(HttpStatus.NOT_IMPLEMENTED);
    }

    @GetMapping("/logement/{logementId}")
    public ResponseEntity<List<Reservation>> getReservationsByLogement(@PathVariable Long logementId) {
        // Note: You'll need to fetch the Logement first or modify this method
        return new ResponseEntity<>(HttpStatus.NOT_IMPLEMENTED);
    }

    @GetMapping("/check-availability")
    public ResponseEntity<Boolean> checkAvailability(
            @RequestParam Long logementId,
            @RequestParam String dateDeb,
            @RequestParam String dateFin) {
        LocalDate dateDebut = LocalDate.parse(dateDeb);
        LocalDate dateFinal = LocalDate.parse(dateFin);

        List<Reservation> conflicts = reservationRepository.findConflictingReservations(
                logementId, dateDebut, dateFinal
        );

        return new ResponseEntity<>(conflicts.isEmpty(), HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Reservation> createReservation(@RequestBody Reservation reservation) {
        // Check for conflicts before creating
        List<Reservation> conflicts = reservationRepository.findConflictingReservations(
                reservation.getLogement().getIdLogement(),
                reservation.getDateDebResv(),
                reservation.getDateFinResv()
        );

        if (!conflicts.isEmpty()) {
            return new ResponseEntity<>(HttpStatus.CONFLICT);
        }

        Reservation savedReservation = reservationRepository.save(reservation);
        return new ResponseEntity<>(savedReservation, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Reservation> updateReservation(@PathVariable Long id,
                                                         @RequestBody Reservation reservation) {
        if (!reservationRepository.existsById(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        reservation.setIdReservation(id);
        Reservation updatedReservation = reservationRepository.save(reservation);
        return new ResponseEntity<>(updatedReservation, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReservation(@PathVariable Long id) {
        if (!reservationRepository.existsById(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        reservationRepository.deleteById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}