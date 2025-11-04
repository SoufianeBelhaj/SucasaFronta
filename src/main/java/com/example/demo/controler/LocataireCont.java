package com.example.demo.controler;


import com.example.demo.model.Locataire;
import com.example.demo.repo.LocataireRepo;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/locataires")
public class LocataireCont {

    private final LocataireRepo locataireRepo;

    public LocataireCont(LocataireRepo locataireRepo) {
        this.locataireRepo = locataireRepo;
    }

    @GetMapping
    public List<Locataire> getAll() {
        return locataireRepo.findAll();
    }

    @PostMapping
    public Locataire create(@RequestBody Locataire locataire) {
        return locataireRepo.save(locataire);
    }

    @PutMapping("/{id}")
    public Locataire update(@PathVariable Long id, @RequestBody Locataire updated) {
        return locataireRepo.findById(id).map(l -> {
            l.setNomLocataire(updated.getNomLocataire());
            l.setPrenomLocataire(updated.getPrenomLocataire());
            l.setNumTelephone(updated.getNumTelephone());
            return locataireRepo.save(l);
        }).orElseThrow(() -> new RuntimeException("Locataire not found"));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        locataireRepo.deleteById(id);
    }
}
