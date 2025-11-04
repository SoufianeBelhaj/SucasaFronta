package com.example.demo.model;


import jakarta.persistence.*;
import java.util.List;

@Entity
public class LocationSansColoc {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idLocal;

    private Double prixResvLogement;
    private String nomDeBailleur;
    private double surfaceDeLogement;
    private int nombreDeChambres;

    @ManyToOne
    @JoinColumn(name = "bailleur_id")
    private Bailleur bailleur;

    @OneToMany(mappedBy = "locationSansColoc", cascade = CascadeType.ALL)
    private List<Reservation> reservations;

    public Long getIdLocal() {
        return idLocal;
    }

    public void setIdLocal(Long idLocal) {
        this.idLocal = idLocal;
    }

    public Double getPrixResvLogement() {
        return prixResvLogement;
    }

    public void setPrixResvLogement(Double prixResvLogement) {
        this.prixResvLogement = prixResvLogement;
    }

    public String getNomDeBailleur() {
        return nomDeBailleur;
    }

    public void setNomDeBailleur(String nomDeBailleur) {
        this.nomDeBailleur = nomDeBailleur;
    }

    public double getSurfaceDeLogement() {
        return surfaceDeLogement;
    }

    public void setSurfaceDeLogement(double surfaceDeLogement) {
        this.surfaceDeLogement = surfaceDeLogement;
    }

    public int getNombreDeChambres() {
        return nombreDeChambres;
    }

    public void setNombreDeChambres(int nombreDeChambres) {
        this.nombreDeChambres = nombreDeChambres;
    }

    public Bailleur getBailleur() {
        return bailleur;
    }

    public void setBailleur(Bailleur bailleur) {
        this.bailleur = bailleur;
    }

    public List<Reservation> getReservations() {
        return reservations;
    }

    public void setReservations(List<Reservation> reservations) {
        this.reservations = reservations;
    }
}
