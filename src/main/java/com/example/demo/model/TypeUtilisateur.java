package com.example.demo.model;

import jakarta.persistence.*;

import java.util.Set;

@Entity
@Table(name = "type_utilisateur")
public class TypeUtilisateur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_type")
    private Long idType;

    @Column(name = "type_utilisateur")
    @Enumerated(EnumType.STRING)
    private TypeUtilisateurEnum typeUtilisateur;

    @OneToMany(mappedBy = "typeUtilisateur")
    private Set<Utilisateur> utilisateurs;

    // Constructors
    public TypeUtilisateur() {}

    public TypeUtilisateur(TypeUtilisateurEnum typeUtilisateur) {
        this.typeUtilisateur = typeUtilisateur;
    }

    // Getters and Setters
    public Long getIdType() {
        return idType;
    }

    public void setIdType(Long idType) {
        this.idType = idType;
    }

    public TypeUtilisateurEnum getTypeUtilisateur() {
        return typeUtilisateur;
    }

    public void setTypeUtilisateur(TypeUtilisateurEnum typeUtilisateur) {
        this.typeUtilisateur = typeUtilisateur;
    }

    public Set<Utilisateur> getUtilisateurs() {
        return utilisateurs;
    }

    public void setUtilisateurs(Set<Utilisateur> utilisateurs) {
        this.utilisateurs = utilisateurs;
    }
}
