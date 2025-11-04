package com.example.demo.repo;

import com.example.demo.model.Bailleur;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BailleurRepo extends JpaRepository<Bailleur, Long> {}