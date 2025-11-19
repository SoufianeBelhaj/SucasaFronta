package com.example.demo.controler;


import com.example.demo.model.Utilisateur;
import com.example.demo.repo.UtilisateurRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/utilisateurs")
@CrossOrigin("*")
public class UtilisateurCont {

    @Autowired
    private UtilisateurRepo utilisateurRepository;

    @GetMapping
    public List<Utilisateur> getAllUtilisateurs() {
        return utilisateurRepository.findAll();
    }

    @GetMapping("/{id}")
    public Utilisateur getUtilisateurById(@PathVariable Long id) {

        return utilisateurRepository.findById(id).orElse(null);
    }

    @PostMapping
    public Utilisateur createUtilisateur(@RequestBody Utilisateur utilisateur) {
        return utilisateurRepository.save(utilisateur);
    }

    @PutMapping("/{id}")
    public Utilisateur updateUtilisateur(@PathVariable Long id, @RequestBody Utilisateur utilisateurDetails) {
        return utilisateurRepository.findById(id).map(utilisateur -> {
            utilisateur.setNomUtilisateur(utilisateurDetails.getNomUtilisateur());
            utilisateur.setPrenomUtilisateur(utilisateurDetails.getPrenomUtilisateur());
            utilisateur.setNumTelephone(utilisateurDetails.getNumTelephone());
            utilisateur.setEmail(utilisateurDetails.getEmail());
            utilisateur.setPassword(utilisateurDetails.getPassword());
            utilisateur.setTypeUtilisateur(utilisateurDetails.getTypeUtilisateur());
            return utilisateurRepository.save(utilisateur);
        }).orElse(null);
    }

    @DeleteMapping("/{id}")
    public void deleteUtilisateur(@PathVariable Long id) {
        utilisateurRepository.deleteById(id);
    }
}
