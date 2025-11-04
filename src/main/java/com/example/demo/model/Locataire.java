package com.example.demo.model;

import jakarta.persistence.*;
import java.util.List;

@Entity
public class Locataire {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idLocataire;

    private String nomLocataire;
    private String prenomLocataire;
    private String numTelephone;

    @OneToMany(mappedBy = "locataire", cascade = CascadeType.ALL)
    private List<Reservation> reservations;

    public Long getIdLocataire() {
        return idLocataire;
    }

    public void setIdLocataire(Long idLocataire) {
        this.idLocataire = idLocataire;
    }

    public String getNomLocataire() {
        return nomLocataire;
    }

    public void setNomLocataire(String nomLocataire) {
        this.nomLocataire = nomLocataire;
    }

    public String getPrenomLocataire() {
        return prenomLocataire;
    }

    public void setPrenomLocataire(String prenomLocataire) {
        this.prenomLocataire = prenomLocataire;
    }

    public String getNumTelephone() {
        return numTelephone;
    }

    public void setNumTelephone(String numTelephone) {
        this.numTelephone = numTelephone;
    }

    public List<Reservation> getReservations() {
        return reservations;
    }

    public void setReservations(List<Reservation> reservations) {
        this.reservations = reservations;
    }
}
