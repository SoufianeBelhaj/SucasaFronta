package com.example.demo.model;


import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "reservation")
public class Reservation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_reservation")
    private Long idReservation;

    @Column(name = "date_deb_resv")
    private LocalDate dateDebResv;

    @Column(name = "date_fin_resv")
    private LocalDate dateFinResv;

    @ManyToOne
    @JoinColumn(name = "id_utilisateur")
    private Utilisateur utilisateur;

    @ManyToOne
    @JoinColumn(name = "id_logement")
    private Logement logement;

    // Constructors
    public Reservation() {}

    public Reservation(LocalDate dateDebResv, LocalDate dateFinResv) {
        this.dateDebResv = dateDebResv;
        this.dateFinResv = dateFinResv;
    }

    // Getters and Setters
    public Long getIdReservation() {
        return idReservation;
    }

    public void setIdReservation(Long idReservation) {
        this.idReservation = idReservation;
    }

    public LocalDate getDateDebResv() {
        return dateDebResv;
    }

    public void setDateDebResv(LocalDate dateDebResv) {
        this.dateDebResv = dateDebResv;
    }

    public LocalDate getDateFinResv() {
        return dateFinResv;
    }

    public void setDateFinResv(LocalDate dateFinResv) {
        this.dateFinResv = dateFinResv;
    }

    public Utilisateur getUtilisateur() {
        return utilisateur;
    }

    public void setUtilisateur(Utilisateur utilisateur) {
        this.utilisateur = utilisateur;
    }

    public Logement getLogement() {
        return logement;
    }

    public void setLogement(Logement logement) {
        this.logement = logement;
    }
}