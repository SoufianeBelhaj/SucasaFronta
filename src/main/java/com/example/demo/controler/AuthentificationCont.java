package com.example.demo.controler;


import com.example.demo.dto.*;
import com.example.demo.model.Utilisateur;
import com.example.demo.repo.UtilisateurRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthentificationCont {

    @Autowired
    private UtilisateurRepo utilisateurRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        try {
            // Find user by email
            Optional<Utilisateur> userOptional = utilisateurRepository.findByEmail(loginRequest.getEmail());

            if (!userOptional.isPresent()) {
                return ResponseEntity
                        .status(HttpStatus.UNAUTHORIZED)
                        .body(new ErrorResponse("Email ou mot de passe incorrect."));
            }

            Utilisateur user = userOptional.get();

            // Verify password (In production, use BCrypt or similar)
            if (!user.getPassword().equals(loginRequest.getPassword())) {
                return ResponseEntity
                        .status(HttpStatus.UNAUTHORIZED)
                        .body(new ErrorResponse("Email ou mot de passe incorrect."));
            }

            // Create response with user info
            LoginResponse response = new LoginResponse();
            response.setIdUtilisateur(user.getIdUtilisateur());
            response.setNomUtilisateur(user.getNomUtilisateur());
            response.setPrenomUtilisateur(user.getPrenomUtilisateur());
            response.setEmail(user.getEmail());
            response.setNumTelephone(user.getNumTelephone());

            // Set role based on TypeUtilisateur
            if (user.getTypeUtilisateur() != null) {
                String role = user.getTypeUtilisateur().getTypeUtilisateur().toString();
                response.setRole(role.substring(0, 1).toUpperCase() + role.substring(1).toLowerCase());
            } else {
                response.setRole("Unknown");
            }

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse("Une erreur est survenue lors de la connexion."));
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Utilisateur utilisateur) {
        try {
            // Check if email already exists
            if (utilisateurRepository.existsByEmail(utilisateur.getEmail())) {
                return ResponseEntity
                        .status(HttpStatus.CONFLICT)
                        .body(new ErrorResponse("Cet email est déjà utilisé."));
            }

            // Save new user (In production, hash the password first)
            Utilisateur savedUser = utilisateurRepository.save(utilisateur);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(savedUser);

        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse("Une erreur est survenue lors de l'inscription."));
        }
    }

    @GetMapping("/verify-email/{email}")
    public ResponseEntity<?> verifyEmail(@PathVariable String email) {
        boolean exists = utilisateurRepository.existsByEmail(email);
        return ResponseEntity.ok(new EmailCheckResponse(exists));
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        // In a real application, you would invalidate the session/token here
        return ResponseEntity.ok(new MessageResponse("Déconnexion réussie"));
    }
}