package com.example.apiprojetointegrador.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
@Table(name = "tb_inspecao_qualidade")
public class InspecaoQualidade {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id_inspecao;
    private String status_qualidade;
    private Double peso_peca_g;
    private Double desperdicio_pct;
    private Double qualidade_pct;
    private long id_usuario;
    private long id_registro;

    public InspecaoQualidade(){

    }

    public long getId_inspecao() {
        return id_inspecao;
    }

    public void setId_inspecao(long id_inspecao) {
        this.id_inspecao = id_inspecao;
    }

    public String getStatus_qualidade() {
        return status_qualidade;
    }

    public void setStatus_qualidade(String status_qualidade) {
        this.status_qualidade = status_qualidade;
    }

    public Double getPeso_peca_g() {
        return peso_peca_g;
    }

    public void setPeso_peca_g(Double peso_peca_g) {
        this.peso_peca_g = peso_peca_g;
    }

    public Double getDesperdicio_pct() {
        return desperdicio_pct;
    }

    public void setDesperdicio_pct(Double desperdicio_pct) {
        this.desperdicio_pct = desperdicio_pct;
    }

    public Double getQualidade_pct() {
        return qualidade_pct;
    }

    public void setQualidade_pct(Double qualidade_pct) {
        this.qualidade_pct = qualidade_pct;
    }

    public long getId_usuario() {
        return id_usuario;
    }

    public void setId_usuario(long id_usuario) {
        this.id_usuario = id_usuario;
    }

    public long getId_registro() {
        return id_registro;
    }

    public void setId_registro(long id_registro) {
        this.id_registro = id_registro;
    }
}
