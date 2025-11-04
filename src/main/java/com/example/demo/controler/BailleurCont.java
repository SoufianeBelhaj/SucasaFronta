package com.example.demo.controler;


import com.example.demo.model.Bailleur;
import com.example.demo.repo.BailleurRepo;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/bailleurs")
public class BailleurCont {

    private final BailleurRepo bailleurRepo;

    public BailleurCont(BailleurRepo bailleurRepo) {
        this.bailleurRepo = bailleurRepo;
    }

    @GetMapping
    public List<Bailleur> getAll() {
        return bailleurRepo.findAll();
    }

    @PostMapping
    public Bailleur create(@RequestBody Bailleur bailleur) {
        return bailleurRepo.save(bailleur);
    }

    @PutMapping("/{id}")
    public Bailleur update(@PathVariable Long id, @RequestBody Bailleur updated) {
        return bailleurRepo.findById(id).map(b -> {
            b.setNomBailleur(updated.getNomBailleur());
            b.setPrenomBailleur(updated.getPrenomBailleur());
            b.setNumTelephone(updated.getNumTelephone());
            return bailleurRepo.save(b);
        }).orElseThrow(() -> new RuntimeException("Bailleur not found"));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        bailleurRepo.deleteById(id);
    }
}
