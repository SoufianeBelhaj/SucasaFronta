package com.example.demo.model;

import jakarta.persistence.*;

import java.util.Set;

@Entity
@Table(name = "logement")
public class Logement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_logement")
    private Long idLogement;

    @Column(name = "surface_logement")
    private Double surfaceLogement;

    @Column(name = "prix_resv_logement")
    private Double prixResvLogement;

    @ManyToOne
    @JoinColumn(name = "id_type")
    private TypeLogement typeLogement;

    @OneToMany(mappedBy = "logement", cascade = CascadeType.ALL)
    private Set<Reservation> reservations;

    // Constructors
    public Logement() {}

    public Logement(Double surfaceLogement, Double prixResvLogement) {
        this.surfaceLogement = surfaceLogement;
        this.prixResvLogement = prixResvLogement;
    }

    // Getters and Setters
    public Long getIdLogement() {
        return idLogement;
    }

    public void setIdLogement(Long idLogement) {
        this.idLogement = idLogement;
    }

    public Double getSurfaceLogement() {
        return surfaceLogement;
    }

    public void setSurfaceLogement(Double surfaceLogement) {
        this.surfaceLogement = surfaceLogement;
    }

    public Double getPrixResvLogement() {
        return prixResvLogement;
    }

    public void setPrixResvLogement(Double prixResvLogement) {
        this.prixResvLogement = prixResvLogement;
    }

    public TypeLogement getTypeLogement() {
        return typeLogement;
    }

    public void setTypeLogement(TypeLogement typeLogement) {
        this.typeLogement = typeLogement;
    }

    public Set<Reservation> getReservations() {
        return reservations;
    }

    public void setReservations(Set<Reservation> reservations) {
        this.reservations = reservations;
    }
}