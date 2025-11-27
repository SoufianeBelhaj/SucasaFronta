package com.example.demo.model;

import jakarta.persistence.*;

import java.util.Set;

@Entity
@Table(name = "type_logement")
public class TypeLogement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_type")
    private Long idType;

    @Column(name = "type_log")
    @Enumerated(EnumType.STRING)
    private TypeLogementEnum typeLog;

    @OneToMany(mappedBy = "typeLogement")
    private Set<Logement> logements;

    // Constructors
    public TypeLogement() {}

    public TypeLogement(TypeLogementEnum typeLog) {
        this.typeLog = typeLog;
    }

    // Getters and Setters
    public Long getIdType() {
        return idType;
    }

    public void setIdType(Long idType) {
        this.idType = idType;
    }

    public TypeLogementEnum getTypeLog() {
        return typeLog;
    }

    public void setTypeLog(TypeLogementEnum typeLog) {
        this.typeLog = typeLog;
    }

    public Set<Logement> getLogements() {
        return logements;
    }

    public void setLogements(Set<Logement> logements) {
        this.logements = logements;
    }
}