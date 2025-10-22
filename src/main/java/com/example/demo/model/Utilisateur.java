package com.example.demo.model;

import com.example.demo.enums.TypeUser;
import jakarta.persistence.*;
import java.util.List;

@Entity
public class Utilisateur {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long identifiant;

    @Column(length = 20)
    private String nomUser;

    @Column(length = 20)
    private String prenomUser;

    @Column(length = 20)
    private String emailUser;

    @Column(length = 20)
    private String numUser;

    @Enumerated(EnumType.STRING)
    private TypeUser typeUser;

    @OneToMany(mappedBy = "utilisateur", cascade = CascadeType.ALL)
    private List<Local> locauxAjoutes;

    @OneToMany(mappedBy = "locataire", cascade = CascadeType.ALL)
    private List<TypeLocal> locations;

    public Long getIdentifiant() {
        return identifiant;
    }

    public void setIdentifiant(Long identifiant) {
        this.identifiant = identifiant;
    }

    public String getNomUser() {
        return nomUser;
    }

    public void setNomUser(String nomUser) {
        this.nomUser = nomUser;
    }

    public String getPrenomUser() {
        return prenomUser;
    }

    public void setPrenomUser(String prenomUser) {
        this.prenomUser = prenomUser;
    }

    public String getEmailUser() {
        return emailUser;
    }

    public void setEmailUser(String emailUser) {
        this.emailUser = emailUser;
    }

    public String getNumUser() {
        return numUser;
    }

    public void setNumUser(String numUser) {
        this.numUser = numUser;
    }

    public TypeUser getTypeUser() {
        return typeUser;
    }

    public void setTypeUser(TypeUser typeUser) {
        this.typeUser = typeUser;
    }

    public List<Local> getLocauxAjoutes() {
        return locauxAjoutes;
    }

    public void setLocauxAjoutes(List<Local> locauxAjoutes) {
        this.locauxAjoutes = locauxAjoutes;
    }

    public List<TypeLocal> getLocations() {
        return locations;
    }

    public void setLocations(List<TypeLocal> locations) {
        this.locations = locations;
    }
}
