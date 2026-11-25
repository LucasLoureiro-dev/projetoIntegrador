package com.example.apiprojetointegrador.repository;

import com.example.apiprojetointegrador.model.InspecaoQualidade;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface InspecaoQualidadeRepository extends JpaRepository<InspecaoQualidade, Long>{
    @Query("SELECT i FROM InspecaoQualidade i JOIN FETCH i.id_registro JOIN FETCH i.id_usuario")
    List<InspecaoQualidade> findAllCompleto();

}
