package com.example.apiprojetointegrador.controller;

import com.example.apiprojetointegrador.model.Peca;


import com.example.apiprojetointegrador.repository.PecaRepository;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/peca")
public class PecaController {
    private PecaRepository repository;

    public PecaController(PecaRepository repository){this.repository = repository;}

    @GetMapping
    public List<Peca> listar(){
        return repository.findAll();
    }

    @GetMapping("/{id_registro}")
    public Peca buscarPorId(@PathVariable("id_registro") Long id_registro){

        return repository.findById(id_registro).orElse(null);
    }

    @PostMapping
    public Peca criar(@RequestBody Peca peca){
        return repository.save(peca);
    }

    @PutMapping("/{id_registro}")
    public Peca atualizar(@PathVariable("id_registro") Long id_registro, @RequestBody Peca peca){
        peca.setId_registro(id_registro);
        return repository.save(peca);
    }

    @DeleteMapping("/{id_registro}")
    public void deleteById(@PathVariable("id_registro") Long id_registro){
        repository.deleteById(id_registro);
    }

}
