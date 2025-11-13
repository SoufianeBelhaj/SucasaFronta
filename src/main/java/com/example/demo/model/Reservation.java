package com.example.demo.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class Reservation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate dateDebResv;
    private LocalDate dateFinResv;

    @ManyToOne
    @JoinColumn(name = "id_utilisateur")
    private Utilisateur utilisateur;

    @ManyToOne
    @JoinColumn(name = "id_logement")
    private Logement logement;

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public LocalDate getDateDebResv() { return dateDebResv; }
    public void setDateDebResv(LocalDate dateDebResv) { this.dateDebResv = dateDebResv; }

    public LocalDate getDateFinResv() { return dateFinResv; }
    public void setDateFinResv(LocalDate dateFinResv) { this.dateFinResv = dateFinResv; }

    public Utilisateur getUtilisateur() { return utilisateur; }
    public void setUtilisateur(Utilisateur utilisateur) { this.utilisateur = utilisateur; }

    public Logement getLogement() { return logement; }
    public void setLogement(Logement logement) { this.logement = logement; }
}
