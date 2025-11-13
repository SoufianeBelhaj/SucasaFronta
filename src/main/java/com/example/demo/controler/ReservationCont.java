package com.example.demo.controler;


import com.example.demo.model.Reservation;
import com.example.demo.model.Logement;
import com.example.demo.model.Utilisateur;
import com.example.demo.repo.ReservationRepo;
import com.example.demo.repo.LogementRepo;
import com.example.demo.repo.UtilisateurRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reservations")
public class ReservationCont {
}
