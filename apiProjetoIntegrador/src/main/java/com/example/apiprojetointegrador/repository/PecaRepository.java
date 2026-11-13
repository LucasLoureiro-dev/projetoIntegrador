package com.example.apiprojetointegrador.repository;

import com.example.apiprojetointegrador.model.Peca;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PecaRepository extends JpaRepository<Peca,Long> {
}
