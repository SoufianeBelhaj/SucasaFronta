package com.example.demo.model;


import jakarta.persistence.*;
import java.util.List;

@Entity
public class LocationAvecFamille {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idLocal;

    private Double prixResvLogement;
    private String nomBailleur;
    private String roleBailleurFamilial;
    private int nombreMembFamille;
    private String espaceDeLogement;
    private double surfaceDeLogement;
    private int nombreDeChambres;

    @ManyToOne
    @JoinColumn(name = "bailleur_id")
    private Bailleur bailleur;

    @OneToMany(mappedBy = "locationAvecFamille", cascade = CascadeType.ALL)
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

    public String getNomBailleur() {
        return nomBailleur;
    }

    public void setNomBailleur(String nomBailleur) {
        this.nomBailleur = nomBailleur;
    }

    public String getRoleBailleurFamilial() {
        return roleBailleurFamilial;
    }

    public void setRoleBailleurFamilial(String roleBailleurFamilial) {
        this.roleBailleurFamilial = roleBailleurFamilial;
    }

    public int getNombreMembFamille() {
        return nombreMembFamille;
    }

    public void setNombreMembFamille(int nombreMembFamille) {
        this.nombreMembFamille = nombreMembFamille;
    }

    public String getEspaceDeLogement() {
        return espaceDeLogement;
    }

    public void setEspaceDeLogement(String espaceDeLogement) {
        this.espaceDeLogement = espaceDeLogement;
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
