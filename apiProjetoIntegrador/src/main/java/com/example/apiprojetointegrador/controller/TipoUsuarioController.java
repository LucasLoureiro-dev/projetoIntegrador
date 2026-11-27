package com.example.apiprojetointegrador.controller;

import com.example.apiprojetointegrador.model.TipoUsuario;
import com.example.apiprojetointegrador.repository.TipoUsuarioRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/tipousuario")
public class TipoUsuarioController {
    private TipoUsuarioRepository repository;

    public TipoUsuarioController(TipoUsuarioRepository repository){this.repository = repository;}

    @GetMapping("/{id_tipo_usuario}")
    public TipoUsuario buscarPorId(@PathVariable("id_tipo_usuario") long id_tipo_usuario){
        return repository.findById(id_tipo_usuario).orElse(null);
    }

    @PostMapping
    public TipoUsuario criar(@RequestBody TipoUsuario tipousuario){ return repository.save(tipousuario);}

    @PutMapping("/{id_tipo_usuario}")
    public TipoUsuario atualizar(@PathVariable("id_tipo_usuario") Long id_tipo_usuario, @RequestBody TipoUsuario tipousuario){
        tipousuario.setId_tipo_usuario(id_tipo_usuario);
        return repository.save(tipousuario);
    }
    @DeleteMapping("/{id_tipo_usuario}")
    public void deleteById(@PathVariable("id_tipo_usuario") Long id_tipo_usuario){
        repository.deleteById(id_tipo_usuario);
    }

    @GetMapping
    public java.util.List<TipoUsuario> listarTodos() {
        return repository.findAll();
    }
}
