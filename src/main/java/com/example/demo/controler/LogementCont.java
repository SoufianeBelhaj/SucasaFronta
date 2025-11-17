package com.example.demo.controler;

import com.example.demo.model.Logement;
import com.example.demo.repo.LogementRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/logements")
@CrossOrigin(origins = "*")
public class LogementCont {

    @Autowired
    private LogementRepo logementRepository;

    @GetMapping
    public List<Logement> getAllLogements() {
        return logementRepository.findAll(); // renvoie un tableau JSON
    }
}
