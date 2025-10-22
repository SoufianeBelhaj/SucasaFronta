package com.example.demo.model;


import com.example.demo.enums.TypeLocalEnum;
import jakarta.persistence.*;

@Entity
public class TypeLocal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long identifiant;

    private String nomLoueur;

    private double prixDeLocation;

    @Enumerated(EnumType.STRING)
    private TypeLocalEnum typeLocal;

    @OneToOne
    @JoinColumn(name = "local_id")
    private Local local;

    @ManyToOne
    @JoinColumn(name = "locataire_id")
    private Utilisateur locataire;

    public Long getIdentifiant() {
        return identifiant;
    }

    public void setIdentifiant(Long identifiant) {
        this.identifiant = identifiant;
    }

    public String getNomLoueur() {
        return nomLoueur;
    }

    public void setNomLoueur(String nomLoueur) {
        this.nomLoueur = nomLoueur;
    }

    public double getPrixDeLocation() {
        return prixDeLocation;
    }

    public void setPrixDeLocation(double prixDeLocation) {
        this.prixDeLocation = prixDeLocation;
    }

    public TypeLocalEnum getTypeLocal() {
        return typeLocal;
    }

    public void setTypeLocal(TypeLocalEnum typeLocal) {
        this.typeLocal = typeLocal;
    }

    public Local getLocal() {
        return local;
    }

    public void setLocal(Local local) {
        this.local = local;
    }

    public Utilisateur getLocataire() {
        return locataire;
    }

    public void setLocataire(Utilisateur locataire) {
        this.locataire = locataire;
    }
}
