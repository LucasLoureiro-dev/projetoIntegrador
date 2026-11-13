package com.example.apiprojetointegrador.model;

import jakarta.persistence.*;

@Entity
@Table(name = "tb_tipo_usuario")

public class TipoUsuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id_tipo_usuario;
    private String ds_tipo_usuario;


    public TipoUsuario(){

    }
    public TipoUsuario (long id_tipo_usuario, String ds_tipo_usuario){
        this.id_tipo_usuario = id_tipo_usuario;
        this.ds_tipo_usuario = ds_tipo_usuario;

    }

    public long getId_tipo_usuario() {
        return id_tipo_usuario;
    }

    public void setId_tipo_usuario(long id_tipo_usuario) {
        this.id_tipo_usuario = id_tipo_usuario;
    }

    public String getDs_tipo_usuario() {
        return ds_tipo_usuario;
    }

    public void setDs_tipo_usuario(String ds_tipo_usuario) {
        this.ds_tipo_usuario = ds_tipo_usuario;
    }
}
