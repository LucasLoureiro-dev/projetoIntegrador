package com.example.apiprojetointegrador.controller;

import com.example.apiprojetointegrador.model.InspecaoQualidade;
import com.example.apiprojetointegrador.model.Maquina;
import com.example.apiprojetointegrador.repository.InspecaoQualidadeRepository;
import org.springframework.http.ResponseEntity;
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

    @GetMapping("/{id_inspecao}")
    public InspecaoQualidade listarPorId(@PathVariable("id_inspecao") long id_inspecao){
        return repository.findById(id_inspecao).orElse(null);
    }

    @PostMapping
    public InspecaoQualidade criar(@RequestBody InspecaoQualidade inspecaoQualidade){
        return repository.save(inspecaoQualidade);
    }
    @PutMapping("/{id_inspecao}")
    public InspecaoQualidade atualizar(@PathVariable("id_inspecao") Long id_inspecao, @RequestBody InspecaoQualidade inspecaoQualidade){
        inspecaoQualidade.setId_inspecao(id_inspecao);
        return repository.save(inspecaoQualidade);
    }

    @DeleteMapping("/{id_inspecao}")
    public void deletar(@PathVariable("id_inspecao") Long id_inspecao) {
        repository.deleteById(id_inspecao);

    }
}
