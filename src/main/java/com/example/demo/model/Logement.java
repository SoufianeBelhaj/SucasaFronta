package com.example.demo.model;




import jakarta.persistence.*;
import java.util.List;

@Entity
public class Logement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idLogement;

    private Double surfaceLogement;
    private Double prixResvLogement;

    @ManyToOne
    @JoinColumn(name = "id_type_logement")
    private TypeLogement typeLogement;

    @OneToMany(mappedBy = "logement", cascade = CascadeType.ALL)
    private List<Reservation> reservations;

    // Getters et Setters
    public Long getIdLogement() { return idLogement; }
    public void setIdLogement(Long idLogement) { this.idLogement = idLogement; }

    public Double getSurfaceLogement() { return surfaceLogement; }
    public void setSurfaceLogement(Double surfaceLogement) { this.surfaceLogement = surfaceLogement; }

    public Double getPrixResvLogement() { return prixResvLogement; }
    public void setPrixResvLogement(Double prixResvLogement) { this.prixResvLogement = prixResvLogement; }

    public TypeLogement getTypeLogement() { return typeLogement; }
    public void setTypeLogement(TypeLogement typeLogement) { this.typeLogement = typeLogement; }

    public List<Reservation> getReservations() { return reservations; }
    public void setReservations(List<Reservation> reservations) { this.reservations = reservations; }
}
