package com.example.demo.controler;

import com.example.demo.model.TypeLocal;
import com.example.demo.repo.TypeLocalRepo;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/types-locaux")
public class TypeLocalCont {

    private final TypeLocalRepo typeLocalRepository;

    public TypeLocalCont(TypeLocalRepo typeLocalRepository) {
        typeLocalRepository = typeLocalRepository;
        this.typeLocalRepository = null;
    }

    @GetMapping
    public List<TypeLocal> getAll() {
        return typeLocalRepository.findAll();
    }

    @PostMapping
    public TypeLocal create(@RequestBody TypeLocal typeLocal) {
        return typeLocalRepository.save(typeLocal);
    }

    @GetMapping("/{id}")
    public TypeLocal getById(@PathVariable Long id) {
        return typeLocalRepository.findById(id).orElseThrow();
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        typeLocalRepository.deleteById(id);
    }
}
