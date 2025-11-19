package com.example.demo.controler;

import com.example.demo.model.TypeLogement;
import com.example.demo.model.TypeLogementEnum;
import com.example.demo.repo.TypeLogementRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/types-logements")
@CrossOrigin(origins = "http://localhost:3000")
public class TypeLogementCont {

    @Autowired
    private TypeLogementRepo typeLogementRepository;

    @GetMapping
    public ResponseEntity<List<TypeLogement>> getAllTypesLogements() {
        List<TypeLogement> types = typeLogementRepository.findAll();
        return new ResponseEntity<>(types, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TypeLogement> getTypeLogementById(@PathVariable Long id) {
        Optional<TypeLogement> type = typeLogementRepository.findById(id);
        return type.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @GetMapping("/type/{typeLog}")
    public ResponseEntity<TypeLogement> getTypeLogementByType(@PathVariable TypeLogementEnum typeLog) {
        Optional<TypeLogement> type = typeLogementRepository.findByTypeLog(typeLog);
        return type.map(value -> new ResponseEntity<>(value, HttpStatus.OK))
                .orElseGet(() -> new ResponseEntity<>(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    public ResponseEntity<TypeLogement> createTypeLogement(@RequestBody TypeLogement typeLogement) {
        TypeLogement savedType = typeLogementRepository.save(typeLogement);
        return new ResponseEntity<>(savedType, HttpStatus.CREATED);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTypeLogement(@PathVariable Long id) {
        if (!typeLogementRepository.existsById(id)) {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        typeLogementRepository.deleteById(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
