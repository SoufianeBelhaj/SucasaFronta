package com.example.demo.model;


import jakarta.persistence.*;

@Entity
public class Local {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long identifiant;

    private double prixDeLocation;

    private String nomDeLoueur;

    @ManyToOne
    @JoinColumn(name = "utilisateur_id")
    private Utilisateur utilisateur;

    @OneToOne(mappedBy = "local", cascade = CascadeType.ALL)
    private TypeLocal typeLocal;

    public Long getIdentifiant() {
        return identifiant;
    }

    public void setIdentifiant(Long identifiant) {
        this.identifiant = identifiant;
    }

    public double getPrixDeLocation() {
        return prixDeLocation;
    }

    public void setPrixDeLocation(double prixDeLocation) {
        this.prixDeLocation = prixDeLocation;
    }

    public String getNomDeLoueur() {
        return nomDeLoueur;
    }

    public void setNomDeLoueur(String nomDeLoueur) {
        this.nomDeLoueur = nomDeLoueur;
    }

    public Utilisateur getUtilisateur() {
        return utilisateur;
    }

    public void setUtilisateur(Utilisateur utilisateur) {
        this.utilisateur = utilisateur;
    }

    public TypeLocal getTypeLocal() {
        return typeLocal;
    }

    public void setTypeLocal(TypeLocal typeLocal) {
        this.typeLocal = typeLocal;
    }
}
