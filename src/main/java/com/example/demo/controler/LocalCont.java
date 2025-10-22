package com.example.demo.controler;


import com.example.demo.model.Local;
import com.example.demo.repo.LocalRepo;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/locaux")

public class LocalCont {

    private final LocalRepo localRepository;

    public LocalCont(LocalRepo localRepository) {
        this.localRepository = localRepository;
    }

    @GetMapping
    public List<Local> getAll() {
        return localRepository.findAll();
    }

    @PostMapping
    public Local create(@RequestBody Local local) {
        return localRepository.save(local);
    }

    @GetMapping("/{id}")
    public Local getById(@PathVariable Long id) {
        return localRepository.findById(id).orElseThrow();
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        localRepository.deleteById(id);
    }
}
