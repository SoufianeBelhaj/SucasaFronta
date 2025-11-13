package com.example.demo.model;


import jakarta.persistence.*;
import java.util.List;

@Entity
public class TypeLogement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idType;

    private String typeLog; // solo, coloc, famille

    @OneToMany(mappedBy = "typeLogement", cascade = CascadeType.ALL)
    private List<Logement> logements;

    // Getters et Setters
    public Long getIdType() { return idType; }
    public void setIdType(Long idType) { this.idType = idType; }

    public String getTypeLog() { return typeLog; }
    public void setTypeLog(String typeLog) { this.typeLog = typeLog; }

    public List<Logement> getLogements() { return logements; }
    public void setLogements(List<Logement> logements) { this.logements = logements; }
}
