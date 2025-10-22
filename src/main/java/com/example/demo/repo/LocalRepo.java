package com.example.demo.repo;

import com.example.demo.model.Local;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LocalRepo extends JpaRepository<Local, Long> {}
