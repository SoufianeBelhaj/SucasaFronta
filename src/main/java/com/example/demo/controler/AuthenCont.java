package com.example.demo.controler;


import com.example.demo.model.Utilisateur;
import com.example.demo.repo.UtilisateurRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*") // Allow React frontend
public class AuthenCont {

    @Autowired
    private UtilisateurRepo utilisateurRepository;

    // -----------------------------
    // Login endpoint
    // -----------------------------
    @PostMapping("/login")
    public Utilisateur login(@RequestBody LoginRequest loginRequest) {
        Optional<Utilisateur> userOpt = utilisateurRepository.findByEmailAndPassword(
                loginRequest.getEmail(), loginRequest.getPassword()
        );

        if (userOpt.isEmpty()) {
            throw new RuntimeException("Email ou mot de passe incorrect");
        }

        return userOpt.get(); // Includes typeUtilisateur for frontend redirect
    }

    // -----------------------------
    // LoginRequest DTO
    // -----------------------------
    public static class LoginRequest {
        private String email;
        private String password;

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }

        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }
}
