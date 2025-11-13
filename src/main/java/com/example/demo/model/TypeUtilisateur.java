package com.example.demo.model;



import jakarta.persistence.*;
import java.util.List;

@Entity
public class TypeUtilisateur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idType;

    private String typeUtilisateur; // bailleur ou locataire

    @OneToMany(mappedBy = "typeUtilisateur", cascade = CascadeType.ALL)
    private List<Utilisateur> utilisateurs;

    // Getters et Setters
    public Long getIdType() { return idType; }
    public void setIdType(Long idType) { this.idType = idType; }

    public String getTypeUtilisateur() { return typeUtilisateur; }
    public void setTypeUtilisateur(String typeUtilisateur) { this.typeUtilisateur = typeUtilisateur; }

    public List<Utilisateur> getUtilisateurs() { return utilisateurs; }
    public void setUtilisateurs(List<Utilisateur> utilisateurs) { this.utilisateurs = utilisateurs; }
}
