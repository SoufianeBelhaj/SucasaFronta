package com.example.demo.controler;

import com.example.demo.model.TypeUtilisateur;
import com.example.demo.model.TypeUtilisateurEnum;
import com.example.demo.repo.TypeUtilisateurRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/types-utilisateurs")
@CrossOrigin(origins = "http://localhost:3000")
public class TypeUtilisateurCont {

    @Autowired
    private TypeUtilisateurRepo typeUtilisateurRepository;

    @GetMapping
    public ResponseEntity<List<TypeUtilisateur>> getAllTypesUtilisateurs() {
        List<TypeUtilisateur> types = typeUtilisateurRepository.findAll();
        return new ResponseEntity<>(types, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TypeUtilisateur> getTypeUtilisateurById(@PathVariable Long id) {
        Optional<TypeUtilisateur> type = typeUtilisateurRepository.findById(id);
        return type.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @GetMapping("/type/{typeUtilisateur}")
    public ResponseEntity<TypeUtilisateur> getTypeUtilisateurByType(
            @PathVariable TypeUtilisateurEnum typeUtilisateur) {
        Optional<TypeUtilisateur> type = typeUtilisateurRepository.findByTypeUtilisateur(typeUtilisateur);
        return type.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public ResponseEntity<TypeUtilisateur> createTypeUtilisateur(@RequestBody TypeUtilisateur typeUtilisateur) {
        TypeUtilisateur savedType = typeUtilisateurRepository.save(typeUtilisateur);
        return new ResponseEntity<>(savedType, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTypeUtilisateur(@PathVariable Long id) {
        if (!typeUtilisateurRepository.existsById(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        typeUtilisateurRepository.deleteById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}