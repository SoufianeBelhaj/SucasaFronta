package com.example.demo.controler;


import com.example.demo.model.Reservation;
import com.example.demo.repo.ReservationRepo;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/reservations")
public class ReservationCont {

    private final ReservationRepo repo;

    public ReservationCont(ReservationRepo repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Reservation> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public Reservation create(@RequestBody Reservation reservation) {
        return repo.save(reservation);
    }

    @PutMapping("/{id}")
    public Reservation update(@PathVariable Long id, @RequestBody Reservation updated) {
        return repo.findById(id).map(r -> {
            r.setDureeDeLocation(updated.getDureeDeLocation());
            r.setLocataire(updated.getLocataire());
            r.setLocationAvecFamille(updated.getLocationAvecFamille());
            r.setLocationSansColoc(updated.getLocationSansColoc());
            return repo.save(r);
        }).orElseThrow(() -> new RuntimeException("Reservation not found"));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
