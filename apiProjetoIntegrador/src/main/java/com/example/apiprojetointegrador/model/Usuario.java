package com.example.apiprojetointegrador.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "tb_usuario")
public class Usuario {
     @Id
     @GeneratedValue(strategy = GenerationType.IDENTITY)
     private long id_usuario;
     private String nome_usuario;
     private int cpf;
     private String email;
     private int id_tipo_usuario;

     public Usuario(){

     }


     public Usuario (long id, String nome, int cpf, String email, int id_tipo_usuario){
          this.id_usuario = id_usuario;
          this.nome_usuario = nome_usuario;
          this.cpf = cpf;
          this.email = email;
          this.id_tipo_usuario = id_tipo_usuario;
     }

      public int getId_tipo_usuario() {
           return id_tipo_usuario;
      }

      public void setId_tipo_usuario(int id_tipo_usuario) {
           this.id_tipo_usuario = id_tipo_usuario;
      }

      public String getEmail() {
           return email;
      }

      public void setEmail(String email) {
           this.email = email;
      }

      public int getCpf() {
           return cpf;
      }

      public void setCpf(int cpf) {
           this.cpf = cpf;
      }

      public String getNome() {
           return nome_usuario;
      }

      public void setNome(String nome) {
           this.nome_usuario = nome_usuario;
      }

      public long getId() {
           return id_usuario;
      }

      public void setId(long id) {
           this.id_usuario = id_usuario;
      }
 }
