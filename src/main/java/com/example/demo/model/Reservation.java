package com.example.demo.model;

import jakarta.persistence.*;

@Entity
public class Reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idReservation;

    private String dureeDeLocation;

    @ManyToOne
    @JoinColumn(name = "locataire_id")
    private Locataire locataire;

    @ManyToOne
    @JoinColumn(name = "location_avec_famille_id")
    private LocationAvecFamille locationAvecFamille;

    @ManyToOne
    @JoinColumn(name = "location_sans_coloc_id")
    private LocationSansColoc locationSansColoc;

    public Long getIdReservation() {
        return idReservation;
    }

    public void setIdReservation(Long idReservation) {
        this.idReservation = idReservation;
    }

    public String getDureeDeLocation() {
        return dureeDeLocation;
    }

    public void setDureeDeLocation(String dureeDeLocation) {
        this.dureeDeLocation = dureeDeLocation;
    }

    public Locataire getLocataire() {
        return locataire;
    }

    public void setLocataire(Locataire locataire) {
        this.locataire = locataire;
    }

    public LocationAvecFamille getLocationAvecFamille() {
        return locationAvecFamille;
    }

    public void setLocationAvecFamille(LocationAvecFamille locationAvecFamille) {
        this.locationAvecFamille = locationAvecFamille;
    }

    public LocationSansColoc getLocationSansColoc() {
        return locationSansColoc;
    }

    public void setLocationSansColoc(LocationSansColoc locationSansColoc) {
        this.locationSansColoc = locationSansColoc;
    }
}



