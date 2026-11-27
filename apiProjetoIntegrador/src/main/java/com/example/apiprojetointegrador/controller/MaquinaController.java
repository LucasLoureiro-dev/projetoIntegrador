package com.example.apiprojetointegrador.controller;

import com.example.apiprojetointegrador.model.Maquina;
import com.example.apiprojetointegrador.repository.MaquinaRepository;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/maquinas")
public class MaquinaController {
    private MaquinaRepository repository;

    public MaquinaController(MaquinaRepository repository){this.repository = repository;}

    @GetMapping
    public List<Maquina> listar(){
        return repository.findAll();
    }

    @GetMapping("/{id_maquina}")
    public Maquina buscarPorId(@PathVariable("id_maquina") Long id_maquina){

        return repository.findById(id_maquina).orElse(null);
    }

    @PostMapping
    public Maquina criar(@RequestBody Maquina maquina){
        return repository.save(maquina);
    }

    @PutMapping("/{id_maquina}")
    public Maquina atualizar(@PathVariable("id_maquina") Long id_maquina, @RequestBody Maquina maquina){
        maquina.setId_maquina(id_maquina);
        return repository.save(maquina);
    }

    @DeleteMapping("/{id_maquina}")
    public void deleteById(@PathVariable("id_maquina") Long id_maquina){
        repository.deleteById(id_maquina);
    }

}
