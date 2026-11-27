package com.example.apiprojetointegrador.controller;

import com.example.apiprojetointegrador.model.Usuario;
import com.example.apiprojetointegrador.repository.UsuarioRepository;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/usuarios")
public class UsuarioController {
    private UsuarioRepository repository;

    public UsuarioController(UsuarioRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Usuario> listar(){
        return repository.findAll();

    }
    @GetMapping("/{id_usuario}")
    public Usuario buscarPorId(@PathVariable("id_usuario") long id_usuario) {return repository.findById(id_usuario).orElse(null);}


    @PostMapping
    public Usuario criar(@RequestBody Usuario usuario){
        return repository.save(usuario);
    }

    @PutMapping("/{id_usuario}")
    public Usuario atualizar(
            @PathVariable("id_usuario") Long id_usuario,
            @RequestBody Usuario usuario) {
        usuario.setId(id_usuario);
        return repository.save(usuario);
    }
    @DeleteMapping("/{id_usuario}")
    public void excluir(@PathVariable("id_usuario") Long id_usuario) {repository.deleteById(id_usuario); }



}
