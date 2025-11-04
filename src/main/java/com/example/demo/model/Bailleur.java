package com.example.demo.model;

import jakarta.persistence.*;

import java.util.List;

@Entity
public class Bailleur {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idBailleur;

    private String nomBailleur;
    private String prenomBailleur;
    private String numTelephone;

    @OneToMany(mappedBy = "bailleur", cascade = CascadeType.ALL)
    private List<LocationAvecFamille> locationsAvecFamille;

    @OneToMany(mappedBy = "bailleur", cascade = CascadeType.ALL)
    private List<LocationSansColoc> locationsSansColoc;

    // Getters & Setters
    public Long getIdBailleur() { return idBailleur; }
    public void setIdBailleur(Long idBailleur) { this.idBailleur = idBailleur; }

    public String getNomBailleur() { return nomBailleur; }
    public void setNomBailleur(String nomBailleur) { this.nomBailleur = nomBailleur; }

    public String getPrenomBailleur() { return prenomBailleur; }
    public void setPrenomBailleur(String prenomBailleur) { this.prenomBailleur = prenomBailleur; }

    public String getNumTelephone() { return numTelephone; }
    public void setNumTelephone(String numTelephone) { this.numTelephone = numTelephone; }
}
