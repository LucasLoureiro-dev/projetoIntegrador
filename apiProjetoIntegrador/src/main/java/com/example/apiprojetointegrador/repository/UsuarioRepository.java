package com.example.apiprojetointegrador.repository;

import com.example.apiprojetointegrador.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UsuarioRepository extends JpaRepository<Usuario,Long> {
}
