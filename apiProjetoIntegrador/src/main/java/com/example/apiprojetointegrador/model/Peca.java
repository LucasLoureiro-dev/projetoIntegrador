package com.example.apiprojetointegrador.model;

import jakarta.persistence.*;

@Entity
@Table(name = "tb_peca")
public class Peca {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id_registro;
    private String ds_peca;

    public Peca(){

    };
    public Peca(int id_peca,String ds_peca){
        this.id_registro = id_registro;
        this.ds_peca = ds_peca;

    };

    public String getDs_peca() {
        return ds_peca;
    }

    public void setDs_peca(String ds_peca) {
        this.ds_peca = ds_peca;
    }

    public long getId_registro() {
        return id_registro;
    }

    public void setId_registro(long id_registro) {
        this.id_registro = id_registro;
    }
}
