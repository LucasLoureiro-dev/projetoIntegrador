package com.example.apiprojetointegrador.controller;

import com.example.apiprojetointegrador.model.InspecaoQualidade;
import com.example.apiprojetointegrador.model.Maquina;
import com.example.apiprojetointegrador.repository.InspecaoQualidadeRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/inspecao_qualidade")
public class InspecaoQualidadeController {
    private InspecaoQualidadeRepository repository;

    public InspecaoQualidadeController(InspecaoQualidadeRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<InspecaoQualidade> listar(){
        return repository.findAll();
    }
    @PostMapping
    public InspecaoQualidade criar(@RequestBody InspecaoQualidade inspecaoQualidade){
        return repository.save(inspecaoQualidade);
    }
}
