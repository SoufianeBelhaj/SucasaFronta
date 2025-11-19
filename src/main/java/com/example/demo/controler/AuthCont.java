package com.example.demo.controler;


import com.example.demo.model.Utilisateur;
import com.example.demo.model.TypeUtilisateur;
import com.example.demo.repo.UtilisateurRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthCont {

    @Autowired
    private UtilisateurRepo utilisateurRepo;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        try {
            Optional<Utilisateur> userOpt = utilisateurRepo.findByEmail(loginRequest.getEmail());

            if (userOpt.isEmpty()) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(createErrorResponse("Email non trouvé"));
            }

            Utilisateur user = userOpt.get();

            // Simple password check (plain text, for demo purposes)
            if (!user.getPassword().equals(loginRequest.getPassword())) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(createErrorResponse("Mot de passe incorrect"));
            }

            // Build clean response JSON
            Map<String, Object> response = new HashMap<>();
            response.put("idUtilisateur", user.getIdUtilisateur());
            response.put("nomUtilisateur", user.getNomUtilisateur());
            response.put("prenomUtilisateur", user.getPrenomUtilisateur());
            response.put("email", user.getEmail());
            response.put("numTelephone", user.getNumTelephone());

            // Add a simple role string instead of embedding the entire TypeUtilisateur object
            TypeUtilisateur type = user.getTypeUtilisateur();
            response.put("role", type != null ? type.getTypeUtilisateur() : "Inconnu");

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Erreur serveur : " + e.getMessage()));
        }
    }

    private Map<String, Object> createErrorResponse(String message) {
        Map<String, Object> resp = new HashMap<>();
        resp.put("success", false);
        resp.put("message", message);
        return resp;
    }

    // DTO for login request
    public static class LoginRequest {
        private String email;
        private String password;

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }

        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }
}
