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
     private String cpf;
     private String email;
     private Integer id_tipo_usuario;
     private String senha;

     public Usuario(){

     }

     public Usuario (Long id, String nome, String cpf, String email, Integer id_tipo_usuario, String senha){
          this.id_usuario = id;
          this.nome_usuario = nome;
          this.cpf = cpf;
          this.email = email;
          this.id_tipo_usuario = id_tipo_usuario;
          this.senha = senha;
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
           this.email = email.trim();
      }

      public String getCpf() {
           return cpf;
      }

      public void setCpf(String cpf) {
           this.cpf = cpf.trim();
      }

      public String getNome() {
           return nome_usuario;
      }

      public void setNome(String nome) {
           this.nome_usuario = nome.trim();
      }

      public Long getId() {
           return id_usuario;
      }

      public void setId(Long id) {
           this.id_usuario = id;
      }

      public String getSenha(){
         return senha;
      }
      public void setSenha(String senha){
         this.senha = senha.trim();
      }
 }
