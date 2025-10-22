package com.example.demo.controler;

import com.example.demo.model.Utilisateur;
import com.example.demo.repo.UtilisateurRepo;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/utilisateurs")
public class UtilisateurCont {

    private final UtilisateurRepo repo;

    public UtilisateurCont(UtilisateurRepo repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Utilisateur> getAll() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public Utilisateur getById(@PathVariable Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Utilisateur create(@RequestBody Utilisateur u) {
        return repo.save(u);
    }

    @PutMapping("/{id}")
    public Utilisateur update(@PathVariable Long id, @RequestBody Utilisateur u) {
        return repo.findById(id).map(x -> {
            x.setEmailUser(u.getEmailUser());
            x.setNomUser(u.getNomUser());
            x.setPrenomUser(u.getPrenomUser());
            x.setNumUser(u.getNumUser());
            x.setTypeUser(u.getTypeUser());
            return repo.save(x);
        }).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!repo.existsById(id))
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        repo.deleteById(id);
    }
}
