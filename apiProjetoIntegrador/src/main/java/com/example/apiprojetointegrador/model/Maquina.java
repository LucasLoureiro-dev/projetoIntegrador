package com.example.apiprojetointegrador.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "tb_maquina")
public class Maquina {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id_maquina;
    private String ds_maquina;

    public Maquina() {
    }

    public Maquina(long id_maquina, String ds_maquina) {
        this.id_maquina = id_maquina;
        this.ds_maquina = ds_maquina;
    }

    public long getId_maquina() {
        return id_maquina;
    }

    public void setId_maquina(long id_maquina) {
        this.id_maquina = id_maquina;
    }

    public String getDs_maquina() {
        return ds_maquina;
    }

    public void setDs_maquina(String ds_maquina) {
        this.ds_maquina = ds_maquina;
    }
}
