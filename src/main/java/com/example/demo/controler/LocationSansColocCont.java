package com.example.demo.controler;



import com.example.demo.model.LocationSansColoc;
import com.example.demo.repo.LocationSansColocRepo;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/locations-sans-coloc")
public class LocationSansColocCont {

    private final LocationSansColocRepo repo;

    public LocationSansColocCont(LocationSansColocRepo repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<LocationSansColoc> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public LocationSansColoc create(@RequestBody LocationSansColoc location) {
        return repo.save(location);
    }

    @PutMapping("/{id}")
    public LocationSansColoc update(@PathVariable Long id, @RequestBody LocationSansColoc updated) {
        return repo.findById(id).map(l -> {
            l.setPrixResvLogement(updated.getPrixResvLogement());
            l.setNomDeBailleur(updated.getNomDeBailleur());
            l.setSurfaceDeLogement(updated.getSurfaceDeLogement());
            l.setNombreDeChambres(updated.getNombreDeChambres());
            return repo.save(l);
        }).orElseThrow(() -> new RuntimeException("Location non trouvée"));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
