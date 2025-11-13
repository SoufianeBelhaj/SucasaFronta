package com.example.demo.repo;


import com.example.demo.model.Logement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LogementRepo extends JpaRepository<Logement, Long> {
}
