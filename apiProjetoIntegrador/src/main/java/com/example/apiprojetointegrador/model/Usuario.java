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
     private Long id_usuario;
     private String nome_usuario;
     // CPF tem 11 dígitos e não cabe em int (máx. 2.147.483.647); String também preserva zeros à esquerda
     private String cpf;
     private String email;
     private Integer id_tipo_usuario;

     public Usuario(){

     }

     public Usuario (Long id, String nome, String cpf, String email, Integer id_tipo_usuario){
          this.id_usuario = id;
          this.nome_usuario = nome;
          this.cpf = cpf;
          this.email = email;
          this.id_tipo_usuario = id_tipo_usuario;
     }

      public Integer getId_tipo_usuario() {
           return id_tipo_usuario;
      }

      public void setId_tipo_usuario(Integer id_tipo_usuario) {
           this.id_tipo_usuario = id_tipo_usuario;
      }

      public String getEmail() {
           return email;
      }

      public void setEmail(String email) {
           this.email = email;
      }

      public String getCpf() {
           return cpf;
      }

      public void setCpf(String cpf) {
           this.cpf = cpf;
      }

      public String getNome() {
           return nome_usuario;
      }

      public void setNome(String nome) {
           this.nome_usuario = nome;
      }

      public Long getId() {
           return id_usuario;
      }

      public void setId(Long id) {
           this.id_usuario = id;
      }
 }
