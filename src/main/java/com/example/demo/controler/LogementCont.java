package com.example.demo.controler;


import com.example.demo.model.Logement;
import com.example.demo.repo.LogementRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/logements")
@CrossOrigin(origins = "http://localhost:3000")
public class LogementCont {

    @Autowired
    private LogementRepo logementRepository;

    @GetMapping
    public ResponseEntity<List<Logement>> getAllLogements() {
        List<Logement> logements = logementRepository.findAll();
        return new ResponseEntity<>(logements, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Logement> getLogementById(@PathVariable Long id) {
        Optional<Logement> logement = logementRepository.findById(id);
        return logement.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @GetMapping("/prix-max/{prix}")
    public ResponseEntity<List<Logement>> getLogementsByPrixMax(@PathVariable Double prix) {
        List<Logement> logements = logementRepository.findByPrixResvLogementLessThanEqual(prix);
        return new ResponseEntity<>(logements, HttpStatus.OK);
    }

    @GetMapping("/surface-min/{surface}")
    public ResponseEntity<List<Logement>> getLogementsBySurfaceMin(@PathVariable Double surface) {
        List<Logement> logements = logementRepository.findBySurfaceLogementGreaterThanEqual(surface);
        return new ResponseEntity<>(logements, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Logement> createLogement(@RequestBody Logement logement) {
        Logement savedLogement = logementRepository.save(logement);
        return new ResponseEntity<>(savedLogement, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Logement> updateLogement(@PathVariable Long id,
                                                   @RequestBody Logement logement) {
        if (!logementRepository.existsById(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        logement.setIdLogement(id);
        Logement updatedLogement = logementRepository.save(logement);
        return new ResponseEntity<>(updatedLogement, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLogement(@PathVariable Long id) {
        if (!logementRepository.existsById(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        logementRepository.deleteById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
