package com.example.demo.repo;

import com.example.demo.model.LocationSansColoc;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LocationSansColocRepo extends JpaRepository<LocationSansColoc, Long> {}