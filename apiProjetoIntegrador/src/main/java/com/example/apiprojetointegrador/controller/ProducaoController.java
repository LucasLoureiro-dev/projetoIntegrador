package com.example.apiprojetointegrador.controller;

import com.example.apiprojetointegrador.model.Producao;
import com.example.apiprojetointegrador.repository.ProducaoRepository;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/producao")
public class ProducaoController {

    private ProducaoRepository repository;

    public ProducaoController(ProducaoRepository repository){this.repository = repository;}

    @GetMapping
    public List<Producao> listar(){
        return repository.findAll();
    }

    @GetMapping("/{id_producao}")
    public Producao buscarPorId(@PathVariable("id_producao") Long id_producao){

        return repository.findById(id_producao).orElse(null);
    }

    @PostMapping
    public Producao criar(@RequestBody Producao producao){
        return repository.save(producao);
    }

    @PutMapping("/{id_producao}")
    public Producao atualizar(@PathVariable("id_producao") Long id_producao, @RequestBody Producao producao){
        producao.setId_producao(id_producao);
        return repository.save(producao);
    }

    @DeleteMapping("/{id_producao}")
    public void deleteById(@PathVariable("id_producao") Long id_producao){
        repository.deleteById(id_producao);
    }


}
