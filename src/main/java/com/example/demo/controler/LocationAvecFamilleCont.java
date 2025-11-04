package com.example.demo.controler;


import com.example.demo.model.LocationAvecFamille;
import com.example.demo.repo.LocationAvecFamilleRepo;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/locations-avec-famille")
public class LocationAvecFamilleCont {

    private final LocationAvecFamilleRepo repo;

    public LocationAvecFamilleCont(LocationAvecFamilleRepo repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<LocationAvecFamille> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public LocationAvecFamille create(@RequestBody LocationAvecFamille location) {
        return repo.save(location);
    }

    @PutMapping("/{id}")
    public LocationAvecFamille update(@PathVariable Long id, @RequestBody LocationAvecFamille updated) {
        return repo.findById(id).map(l -> {
            l.setPrixResvLogement(updated.getPrixResvLogement());
            l.setNomBailleur(updated.getNomBailleur());
            l.setRoleBailleurFamilial(updated.getRoleBailleurFamilial());
            l.setNombreMembFamille(updated.getNombreMembFamille());
            l.setEspaceDeLogement(updated.getEspaceDeLogement());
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
