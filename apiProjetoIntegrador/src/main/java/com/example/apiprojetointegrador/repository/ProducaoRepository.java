package com.example.apiprojetointegrador.repository;

import com.example.apiprojetointegrador.model.Producao;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProducaoRepository extends JpaRepository<Producao, Long> {
}
